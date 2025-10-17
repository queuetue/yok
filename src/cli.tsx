#!/usr/bin/env node

import React from 'react';
import { render } from 'ink';
import { App } from './components/App.js';
import { ConnectionConfig } from './types/runtime.js';

// Parse command line arguments
function parseArgs(): ConnectionConfig {
    const args = process.argv.slice(2);
    const config: ConnectionConfig = {
        runtime_id: 'evodevo-main',
        host: 'localhost',
        port: 4222,
        protocol: 'nats'
    };

    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        const value = args[i + 1];

        switch (arg) {
            case '--runtime-id':
            case '-r':
                if (value) {
                    config.runtime_id = value;
                    i++; // Skip next arg as it's the value
                }
                break;

            case '--host':
            case '-h':
                if (value) {
                    config.host = value;
                    i++;
                }
                break;

            case '--port':
            case '-p':
                if (value && !isNaN(parseInt(value))) {
                    config.port = parseInt(value);
                    i++;
                }
                break;

            case '--protocol':
                if (value && ['nats', 'mqtt', 'ws', 'http'].includes(value)) {
                    config.protocol = value as any;
                    i++;
                }
                break;

            case '--nats':
                config.protocol = 'nats';
                config.port = 4222;
                break;

            case '--mqtt':
                config.protocol = 'mqtt';
                config.port = 1883;
                break;

            case '--ws':
                config.protocol = 'ws';
                config.port = 8080;
                break;

            case '--http':
                config.protocol = 'http';
                config.port = 8080;
                break;

            case '--username':
            case '-u':
                if (value) {
                    config.auth = config.auth || {};
                    config.auth.username = value;
                    i++;
                }
                break;

            case '--password':
                if (value) {
                    config.auth = config.auth || {};
                    config.auth.password = value;
                    i++;
                }
                break;

            case '--token':
            case '-t':
                if (value) {
                    config.auth = config.auth || {};
                    config.auth.token = value;
                    i++;
                }
                break;

            case '--help':
                showHelp();
                process.exit(0);
                break;

            case '--version':
                showVersion();
                process.exit(0);
                break;

            default:
                if (arg.startsWith('-')) {
                    console.error(`Unknown option: ${arg}`);
                    showHelp();
                    process.exit(1);
                }
                break;
        }
    }

    return config;
}

function showHelp() {
    console.log(`
Yok - EvoDevo Runtime Monitor

USAGE:
    yok [OPTIONS]

OPTIONS:
    -r, --runtime-id <ID>     Runtime ID to monitor (default: evodevo-main)
    -h, --host <HOST>         Host to connect to (default: localhost)
    -p, --port <PORT>         Port to connect to (default: 4222 for NATS)
    --protocol <PROTOCOL>     Protocol: nats, mqtt, ws, http (default: nats)
    
    --nats                    Use NATS protocol on port 4222
    --mqtt                    Use MQTT protocol on port 1883
    --ws                      Use WebSocket protocol on port 8080
    --http                    Use HTTP polling on port 8080
    
    -u, --username <USER>     Username for authentication
    --password <PASS>         Password for authentication
    -t, --token <TOKEN>       Token for authentication
    
    --help                    Show this help message
    --version                 Show version information

EXAMPLES:
    # Connect to local NATS server (default)
    yok
    
    # Connect to specific runtime with NATS
    yok --runtime-id stone-seeker-001 --host runtime.example.com
    
    # Connect using MQTT
    yok --mqtt --host broker.example.com --port 1883
    
    # Connect with authentication
    yok --username admin --password secret
    
    # Connect using WebSocket
    yok --ws --host api.example.com --port 3000

KEYBOARD SHORTCUTS:
    1           - Overview mode
    2           - Agents view
    3           - Events stream
    4           - Metrics charts
    c           - Clear all data
    r           - Reconnect
    h           - Show help
    q/ESC       - Quit

For more information, visit: https://github.com/evodevo-project/yok
`);
}

function showVersion() {
    // In a real implementation, this would read from package.json
    console.log('Yok v0.1.0 - EvoDevo Runtime Monitor');
}

function validateConfig(config: ConnectionConfig): void {
    if (!config.runtime_id.trim()) {
        console.error('Error: Runtime ID cannot be empty');
        process.exit(1);
    }

    if (!config.host.trim()) {
        console.error('Error: Host cannot be empty');
        process.exit(1);
    }

    if (config.port < 1 || config.port > 65535) {
        console.error('Error: Port must be between 1 and 65535');
        process.exit(1);
    }
}

// Main execution
export async function main() {
    try {
        const config = parseArgs();
        validateConfig(config);

        // Show connection info
        console.log(`🔧 Yok - EvoDevo Runtime Monitor`);
        console.log(`📡 Connecting to: ${config.protocol}://${config.host}:${config.port}`);
        console.log(`🏷️  Runtime ID: ${config.runtime_id}`);
        console.log(`⚡ Starting monitor... (Press 'h' for help, 'q' to quit)\n`);

        // Render the Ink app
        const { unmount } = render(<App config={config} />);

        // Handle graceful shutdown
        const handleShutdown = () => {
            console.log('\n👋 Shutting down Yok monitor...');
            unmount();
            process.exit(0);
        };

        process.on('SIGINT', handleShutdown);
        process.on('SIGTERM', handleShutdown);

    } catch (error) {
        console.error('❌ Failed to start Yok monitor:', error);
        process.exit(1);
    }
}

// Only run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    main().catch(error => {
        console.error('❌ Unexpected error:', error);
        process.exit(1);
    });
}