import React, { useState, useEffect } from 'react';
import { Text, Box, useInput, useApp } from 'ink';
import { RuntimeMonitor } from '../lib/monitor.js';
import { RuntimeStatus } from './RuntimeStatus.js';
import { AgentList } from './AgentList.js';
import { EventStream } from './EventStream.js';
import { MetricsChart } from './MetricsChart.js';
import {
    RuntimeStatus as RuntimeStatusType,
    AgentState,
    RuntimeEvent,
    RuntimeMetrics,
    ConnectionConfig
} from '../types/runtime.js';

interface AppProps {
    config: ConnectionConfig;
}

type ViewMode = 'overview' | 'agents' | 'events' | 'metrics';

export const App: React.FC<AppProps> = ({ config }) => {
    const { exit } = useApp();

    // Monitor state
    const [monitor, setMonitor] = useState<RuntimeMonitor | null>(null);
    const [connected, setConnected] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Runtime data
    const [status, setStatus] = useState<RuntimeStatusType | undefined>();
    const [agents, setAgents] = useState<AgentState[]>([]);
    const [events, setEvents] = useState<RuntimeEvent[]>([]);
    const [metrics, setMetrics] = useState<RuntimeMetrics[]>([]);

    // UI state
    const [viewMode, setViewMode] = useState<ViewMode>('overview');
    const [selectedAgent, setSelectedAgent] = useState<string | undefined>();
    const [showHelp, setShowHelp] = useState(false);

    // Initialize monitor
    useEffect(() => {
        const runtimeMonitor = new RuntimeMonitor(config);
        setMonitor(runtimeMonitor);

        // Set up event handlers
        runtimeMonitor.on('connection-changed', setConnected);
        runtimeMonitor.on('error', (err: Error) => setError(err.message));
        runtimeMonitor.on('status-updated', setStatus);
        runtimeMonitor.on('agent-updated', (agent: AgentState) => {
            setAgents(prev => {
                const filtered = prev.filter(a => a.agent_id !== agent.agent_id);
                return [agent, ...filtered];
            });
        });
        runtimeMonitor.on('event-received', (event: RuntimeEvent) => {
            setEvents(prev => [event, ...prev.slice(0, 999)]); // Keep last 1000 events
        });
        runtimeMonitor.on('metrics-updated', (metric: RuntimeMetrics) => {
            setMetrics(prev => [metric, ...prev.slice(0, 99)]); // Keep last 100 metrics
        });

        // Start monitoring
        runtimeMonitor.start().catch(err => {
            setError(`Failed to start monitor: ${err.message}`);
        });

        // Cleanup on unmount
        return () => {
            runtimeMonitor.stop();
        };
    }, [config]);

    // Keyboard input handling
    useInput((input, key) => {
        if (key.escape || input === 'q') {
            exit();
            return;
        }

        if (input === 'h' || key.return && showHelp) {
            setShowHelp(!showHelp);
            return;
        }

        if (showHelp) return;

        switch (input) {
            case '1':
                setViewMode('overview');
                break;
            case '2':
                setViewMode('agents');
                break;
            case '3':
                setViewMode('events');
                break;
            case '4':
                setViewMode('metrics');
                break;
            case 'c':
                // Clear data
                if (monitor) {
                    monitor.clearAll();
                    setAgents([]);
                    setEvents([]);
                    setMetrics([]);
                }
                break;
            case 'r':
                // Reconnect
                if (monitor) {
                    monitor.stop().then(() => monitor.start());
                }
                break;
        }
    });

    if (showHelp) {
        return (
            <Box borderStyle="round" borderColor="yellow" padding={1} flexDirection="column">
                <Text color="yellow" bold>🔧 Yok - EvoDevo Runtime Monitor Help</Text>
                <Text></Text>
                <Text color="cyan">Navigation:</Text>
                <Text>  1 - Overview mode</Text>
                <Text>  2 - Agents view</Text>
                <Text>  3 - Events stream</Text>
                <Text>  4 - Metrics charts</Text>
                <Text></Text>
                <Text color="cyan">Actions:</Text>
                <Text>  c - Clear all data</Text>
                <Text>  r - Reconnect to runtime</Text>
                <Text>  h - Toggle this help</Text>
                <Text>  q/ESC - Quit</Text>
                <Text></Text>
                <Text color="gray">Press h or Enter to close help</Text>
            </Box>
        );
    }

    const renderHeader = () => (
        <Box marginBottom={1}>
            <Text color="cyan" bold>🔧 Yok - EvoDevo Runtime Monitor</Text>
            <Text color="gray"> | Runtime: {config.runtime_id}</Text>
            <Text color="gray"> | Mode: {viewMode}</Text>
            <Text color="gray"> | Press 'h' for help</Text>
        </Box>
    );

    const renderOverview = () => (
        <Box flexDirection="column">
            <RuntimeStatus status={status} connected={connected} error={error || undefined} />
            <Box marginTop={1}>
                <Box width="50%" paddingRight={2}>
                    <AgentList agents={agents.slice(0, 10)} />
                </Box>
                <Box width="50%">
                    <EventStream events={events.slice(0, 10)} showTimestamps={false} />
                </Box>
            </Box>
        </Box>
    );

    const renderAgents = () => (
        <AgentList
            agents={agents}
            selectedAgent={selectedAgent}
            showDetails={true}
        />
    );

    const renderEvents = () => (
        <EventStream
            events={events}
            maxEvents={30}
            showTimestamps={true}
            filterAgent={selectedAgent}
        />
    );

    const renderMetrics = () => (
        <MetricsChart metrics={metrics} />
    );

    const renderContent = () => {
        switch (viewMode) {
            case 'agents':
                return renderAgents();
            case 'events':
                return renderEvents();
            case 'metrics':
                return renderMetrics();
            default:
                return renderOverview();
        }
    };

    const renderFooter = () => (
        <Box marginTop={1}>
            <Text color="gray" dimColor>
                Connected: {connected ? '🟢' : '🔴'} |
                Agents: {agents.length} |
                Events: {events.length} |
                Last update: {status ? new Date(status.timestamp).toLocaleTimeString() : 'Never'}
            </Text>
        </Box>
    );

    return (
        <Box flexDirection="column" padding={1}>
            {renderHeader()}
            {renderContent()}
            {renderFooter()}
        </Box>
    );
};