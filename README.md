# Yok - EvoDevo Runtime Monitor

A terminal-based monitoring tool for EvoDevo agent runtimes, built with React and Ink.

## Features

- 🔄 Real-time monitoring of EvoDevo agent runtimes
- 📊 Live metrics visualization with sparklines
- 🤖 Agent state tracking and lifecycle monitoring
- 📜 Event stream with filtering capabilities
- 🌐 Multiple connection protocols (NATS, MQTT, WebSocket, HTTP)
- ⌨️ Interactive terminal UI with keyboard shortcuts

## Installation

Install globally via npm:

```bash
npm install -g yok
```

Or run directly with npx:

```bash
npx yok --help
```

## Usage

### Basic Usage

Connect to a local EvoDevo runtime using default NATS connection:

```bash
yok
```

### Connection Options

```bash
# Connect to specific runtime
yok --runtime-id stone-seeker-001 --host runtime.example.com

# Use MQTT protocol
yok --mqtt --host broker.example.com --port 1883

# Use WebSocket
yok --ws --host api.example.com --port 3000

# With authentication
yok --username admin --password secret
```

### Command Line Options

```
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

--help                    Show help message
--version                 Show version information
```

## Interactive Controls

Once yok is running, use these keyboard shortcuts:

- **1** - Overview mode (default)
- **2** - Agents view (detailed agent information)
- **3** - Events stream (real-time event log)
- **4** - Metrics charts (performance visualization)
- **c** - Clear all cached data
- **r** - Reconnect to runtime
- **h** - Show/hide help overlay
- **q/ESC** - Quit application

## Views

### Overview Mode
Shows a summary dashboard with runtime status, active agents, and recent events.

### Agents View
Detailed list of all agents with their current state, position, energy levels, and last update times.

### Events Stream
Real-time stream of runtime events with timestamps, event types, and associated data.

### Metrics Charts
Performance visualization using sparklines for CPU usage, memory usage, agent count, and events per second.

## Protocol Support

Yok supports multiple connection protocols to accommodate different EvoDevo deployment scenarios:

- **NATS** - High-performance messaging system (default)
- **MQTT** - IoT-friendly publish/subscribe protocol
- **WebSocket** - Real-time web-based connections
- **HTTP** - Polling-based connection for simple setups

## Development

### Building from Source

```bash
git clone https://github.com/queuetue/yok.git
cd yok
npm install
npm run build
npm start
```

### Development Mode

```bash
npm run dev  # Watch mode for TypeScript compilation
```

## Integration with EvoDevo

Yok is designed to work with the EvoDevo agent framework, specifically integrating with:

- **Stone Seeker Demo** - Quest-based agent scenarios
- **Runtime Discovery** - Automatic detection of available runtimes
- **Agent Lifecycle Events** - Spawn, action, termination tracking
- **Scenario Injection** - Monitor dynamically injected scenarios

## Requirements

- Node.js 18+
- Active EvoDevo runtime with supported message bus

## License

MIT License - see LICENSE file for details.

## Contributing

Contributions welcome! Please see the EvoDevo project guidelines.

## Related Projects

- [EvoDevo](https://github.com/evodevo-project/evodevo) - The main agent framework
- [Stone Seeker Demo](https://github.com/evodevo-project/evodevo/tree/main/demos/stone_seeker) - Example runtime scenarios