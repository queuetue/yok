import React from 'react';
import { Text, Box } from 'ink';
import { RuntimeMetrics } from '../types/runtime.js';

interface MetricsChartProps {
    metrics: RuntimeMetrics[];
    width?: number;
    height?: number;
    showLegend?: boolean;
}

export const MetricsChart: React.FC<MetricsChartProps> = ({
    metrics,
    width = 60,
    height = 10,
    showLegend = true
}) => {
    if (metrics.length === 0) {
        return (
            <Box borderStyle="round" borderColor="gray" padding={1}>
                <Text color="gray">📈 No metrics data</Text>
            </Box>
        );
    }

    // Prepare data for visualization
    const recentMetrics = metrics.slice(0, width);
    const reversedMetrics = recentMetrics.reverse(); // Oldest to newest for chart

    // Calculate ranges for normalization
    const cpuValues = reversedMetrics.map(m => m.cpu_usage);
    const memoryValues = reversedMetrics.map(m => m.memory_usage);
    const agentValues = reversedMetrics.map(m => m.active_agents);
    const eventValues = reversedMetrics.map(m => m.events_per_second);

    const maxCpu = Math.max(...cpuValues, 100);
    const maxMemory = Math.max(...memoryValues, 100);
    const maxAgents = Math.max(...agentValues, 1);
    const maxEvents = Math.max(...eventValues, 1);

    // Chart rendering functions
    const getBarHeight = (value: number, max: number) => {
        return Math.floor((value / max) * (height - 1));
    };

    const getBarChar = (intensity: number) => {
        if (intensity === 0) return ' ';
        if (intensity < 0.25) return '▁';
        if (intensity < 0.5) return '▃';
        if (intensity < 0.75) return '▅';
        return '█';
    };

    const renderSparkline = (values: number[], max: number, color: string) => {
        return values.map((value, index) => {
            const normalized = value / max;
            const char = getBarChar(normalized);
            return (
                <Text key={index} color={color}>
                    {char}
                </Text>
            );
        });
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const latestMetrics = metrics[0];

    return (
        <Box borderStyle="round" borderColor="green" padding={1} flexDirection="column">
            <Box marginBottom={1}>
                <Text color="green" bold>
                    📈 Runtime Metrics
                </Text>
                <Text color="gray"> (Last {reversedMetrics.length} samples)</Text>
            </Box>

            {/* Current values */}
            <Box marginBottom={1} flexDirection="column">
                <Box>
                    <Box width={20}>
                        <Text color="red">CPU Usage:</Text>
                    </Box>
                    <Box width={10}>
                        <Text>{latestMetrics.cpu_usage.toFixed(1)}%</Text>
                    </Box>
                    <Box>
                        {renderSparkline(cpuValues, maxCpu, 'red')}
                    </Box>
                </Box>

                <Box>
                    <Box width={20}>
                        <Text color="blue">Memory Usage:</Text>
                    </Box>
                    <Box width={10}>
                        <Text>{latestMetrics.memory_usage.toFixed(1)}%</Text>
                    </Box>
                    <Box>
                        {renderSparkline(memoryValues, maxMemory, 'blue')}
                    </Box>
                </Box>

                <Box>
                    <Box width={20}>
                        <Text color="yellow">Active Agents:</Text>
                    </Box>
                    <Box width={10}>
                        <Text>{latestMetrics.active_agents}</Text>
                    </Box>
                    <Box>
                        {renderSparkline(agentValues, maxAgents, 'yellow')}
                    </Box>
                </Box>

                <Box>
                    <Box width={20}>
                        <Text color="magenta">Events/sec:</Text>
                    </Box>
                    <Box width={10}>
                        <Text>{latestMetrics.events_per_second.toFixed(1)}</Text>
                    </Box>
                    <Box>
                        {renderSparkline(eventValues, maxEvents, 'magenta')}
                    </Box>
                </Box>
            </Box>

            {showLegend && (
                <Box marginTop={1}>
                    <Text color="gray" dimColor>
                        Last updated: {formatTimestamp(latestMetrics.timestamp)}
                    </Text>
                </Box>
            )}

            {/* Performance indicators */}
            <Box marginTop={1}>
                <Text color="gray">Status: </Text>
                {latestMetrics.cpu_usage > 80 && (
                    <Text color="red">🔥 High CPU </Text>
                )}
                {latestMetrics.memory_usage > 80 && (
                    <Text color="red">💾 High Memory </Text>
                )}
                {latestMetrics.cpu_usage < 80 && latestMetrics.memory_usage < 80 && (
                    <Text color="green">✅ Normal </Text>
                )}
            </Box>
        </Box>
    );
};