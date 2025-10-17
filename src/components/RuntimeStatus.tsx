import React from 'react';
import { Text, Box } from 'ink';
import { RuntimeStatus as RuntimeStatusType } from '../types/runtime.js';

interface RuntimeStatusProps {
    status?: RuntimeStatusType;
    connected: boolean;
    error?: string;
}

export const RuntimeStatus: React.FC<RuntimeStatusProps> = ({
    status,
    connected,
    error
}) => {
    if (error) {
        return (
            <Box borderStyle="round" borderColor="red" padding={1}>
                <Text color="red">❌ Error: {error}</Text>
            </Box>
        );
    }

    if (!connected) {
        return (
            <Box borderStyle="round" borderColor="yellow" padding={1}>
                <Text color="yellow">🔄 Connecting to runtime...</Text>
            </Box>
        );
    }

    if (!status) {
        return (
            <Box borderStyle="round" borderColor="gray" padding={1}>
                <Text color="gray">⏳ Waiting for status...</Text>
            </Box>
        );
    }

    const statusColor = {
        healthy: 'green',
        degraded: 'yellow',
        error: 'red',
        starting: 'blue',
        stopping: 'yellow'
    }[status.status] as any;

    const statusIcon = {
        healthy: '🟢',
        degraded: '🟡',
        error: '🔴',
        starting: '🔵',
        stopping: '🟡'
    }[status.status];

    const uptimeHours = Math.floor(status.uptime / 3600);
    const uptimeMinutes = Math.floor((status.uptime % 3600) / 60);

    return (
        <Box borderStyle="round" borderColor={statusColor} padding={1}>
            <Box flexDirection="column">
                <Text color={statusColor} bold>
                    {statusIcon} Runtime: {status.runtime_id}
                </Text>
                <Text>
                    Status: <Text color={statusColor}>{status.status.toUpperCase()}</Text>
                </Text>
                <Box>
                    <Box marginRight={2}>
                        <Text>Agents: <Text color="cyan">{status.active_agents}</Text></Text>
                    </Box>
                    <Box marginRight={2}>
                        <Text>Events: <Text color="magenta">{status.total_events}</Text></Text>
                    </Box>
                    <Text>
                        Uptime: <Text color="blue">{uptimeHours}h {uptimeMinutes}m</Text>
                    </Text>
                </Box>
                <Box>
                    <Box marginRight={2}>
                        <Text>Memory: <Text color="yellow">{status.memory_usage}</Text></Text>
                    </Box>
                    <Text>CPU: <Text color="yellow">{status.cpu_usage}</Text></Text>
                </Box>
                <Text color="gray" dimColor>
                    Last update: {new Date(status.timestamp).toLocaleTimeString()}
                </Text>
            </Box>
        </Box>
    );
};