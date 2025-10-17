import React from 'react';
import { Text, Box } from 'ink';
import { AgentState } from '../types/runtime.js';

interface AgentListProps {
    agents: AgentState[];
    selectedAgent?: string;
    showDetails?: boolean;
}

export const AgentList: React.FC<AgentListProps> = ({
    agents,
    selectedAgent,
    showDetails = false
}) => {
    if (agents.length === 0) {
        return (
            <Box borderStyle="round" borderColor="gray" padding={1}>
                <Text color="gray">No agents found</Text>
            </Box>
        );
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return 'green';
            case 'idle':
                return 'yellow';
            case 'error':
                return 'red';
            case 'terminated':
                return 'gray';
            default:
                return 'white';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'active':
                return '🟢';
            case 'idle':
                return '🟡';
            case 'error':
                return '🔴';
            case 'terminated':
                return '⚫';
            default:
                return '⚪';
        }
    };

    const formatPosition = (position?: [number, number]) => {
        if (!position) return 'N/A';
        return `(${position[0].toFixed(1)}, ${position[1].toFixed(1)})`;
    };

    const formatEnergy = (energy?: number) => {
        if (energy === undefined) return 'N/A';
        return `${(energy * 100).toFixed(0)}%`;
    };

    const formatLastUpdate = (lastUpdate: string) => {
        const now = new Date();
        const update = new Date(lastUpdate);
        const diffMs = now.getTime() - update.getTime();
        const diffSec = Math.floor(diffMs / 1000);

        if (diffSec < 60) return `${diffSec}s ago`;
        const diffMin = Math.floor(diffSec / 60);
        if (diffMin < 60) return `${diffMin}m ago`;
        const diffHour = Math.floor(diffMin / 60);
        return `${diffHour}h ago`;
    };

    return (
        <Box borderStyle="round" borderColor="blue" padding={1} flexDirection="column">
            <Box marginBottom={1}>
                <Text color="blue" bold>
                    📊 Agents ({agents.length})
                </Text>
            </Box>

            {showDetails ? (
                // Detailed view
                <Box flexDirection="column">
                    {agents.map((agent, index) => {
                        const isSelected = agent.agent_id === selectedAgent;
                        const borderColor = isSelected ? 'cyan' : 'gray';

                        return (
                            <Box
                                key={agent.agent_id}
                                borderStyle="single"
                                borderColor={borderColor}
                                padding={1}
                                marginBottom={index < agents.length - 1 ? 1 : 0}
                            >
                                <Box flexDirection="column" width="100%">
                                    <Box>
                                        <Text color={getStatusColor(agent.status)}>
                                            {getStatusIcon(agent.status)} {agent.agent_id}
                                        </Text>
                                        <Text color="gray"> ({agent.agent_type})</Text>
                                    </Box>

                                    <Box marginTop={1}>
                                        <Box width="50%">
                                            <Text>Position: {formatPosition(agent.position)}</Text>
                                        </Box>
                                        <Box width="50%">
                                            <Text>Energy: {formatEnergy(agent.energy)}</Text>
                                        </Box>
                                    </Box>

                                    <Box marginTop={1}>
                                        <Text color="gray">
                                            Last seen: {formatLastUpdate(agent.last_update)}
                                        </Text>
                                    </Box>
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
            ) : (
                // Compact view
                <Box flexDirection="column">
                    {agents.map((agent) => (
                        <Box key={agent.agent_id} marginBottom={1}>
                            <Box width={30}>
                                <Text color={getStatusColor(agent.status)}>
                                    {getStatusIcon(agent.status)} {agent.agent_id}
                                </Text>
                            </Box>
                            <Box width={15}>
                                <Text color="gray">{agent.agent_type}</Text>
                            </Box>
                            <Box width={15}>
                                <Text>{formatPosition(agent.position)}</Text>
                            </Box>
                            <Box width={10}>
                                <Text>{formatEnergy(agent.energy)}</Text>
                            </Box>
                            <Box>
                                <Text color="gray" dimColor>
                                    {formatLastUpdate(agent.last_update)}
                                </Text>
                            </Box>
                        </Box>
                    ))}
                </Box>
            )}
        </Box>
    );
};