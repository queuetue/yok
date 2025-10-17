import React from 'react';
import { Text, Box } from 'ink';
import { RuntimeEvent } from '../types/runtime.js';

interface EventStreamProps {
    events: RuntimeEvent[];
    maxEvents?: number;
    showTimestamps?: boolean;
    filterType?: string;
    filterAgent?: string;
}

export const EventStream: React.FC<EventStreamProps> = ({
    events,
    maxEvents = 20,
    showTimestamps = true,
    filterType,
    filterAgent
}) => {
    // Filter events based on props
    let filteredEvents = events;

    if (filterType) {
        filteredEvents = filteredEvents.filter(event => event.type === filterType);
    }

    if (filterAgent) {
        filteredEvents = filteredEvents.filter(event => event.agent_id === filterAgent);
    }

    // Limit to maxEvents
    const displayEvents = filteredEvents.slice(0, maxEvents);

    const getEventColor = (eventType: string) => {
        switch (eventType) {
            case 'agent.spawned':
            case 'agent.started':
                return 'green';
            case 'agent.terminated':
            case 'agent.error':
                return 'red';
            case 'agent.action':
            case 'agent.move':
                return 'blue';
            case 'quest.started':
            case 'quest.completed':
                return 'magenta';
            case 'system.warning':
                return 'yellow';
            case 'system.error':
                return 'red';
            default:
                return 'white';
        }
    };

    const getEventIcon = (eventType: string) => {
        switch (eventType) {
            case 'agent.spawned':
                return '🐣';
            case 'agent.started':
                return '▶️';
            case 'agent.terminated':
                return '💀';
            case 'agent.error':
                return '❌';
            case 'agent.action':
                return '⚡';
            case 'agent.move':
                return '🚶';
            case 'quest.started':
                return '🎯';
            case 'quest.completed':
                return '✅';
            case 'quest.failed':
                return '❌';
            case 'system.warning':
                return '⚠️';
            case 'system.error':
                return '🚨';
            default:
                return '📝';
        }
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const formatEventData = (data?: Record<string, any>) => {
        if (!data || Object.keys(data).length === 0) return '';

        // Format common data fields
        const parts: string[] = [];

        if (data.action) parts.push(`action: ${data.action}`);
        if (data.position) parts.push(`pos: (${data.position[0]?.toFixed(1)}, ${data.position[1]?.toFixed(1)})`);
        if (data.energy !== undefined) parts.push(`energy: ${(data.energy * 100).toFixed(0)}%`);
        if (data.target) parts.push(`target: ${data.target}`);
        if (data.message) parts.push(`msg: "${data.message}"`);
        if (data.error) parts.push(`error: ${data.error}`);

        return parts.length > 0 ? ` [${parts.join(', ')}]` : '';
    };

    if (displayEvents.length === 0) {
        return (
            <Box borderStyle="round" borderColor="gray" padding={1}>
                <Text color="gray">
                    📜 No events
                    {filterType && ` (filtered by type: ${filterType})`}
                    {filterAgent && ` (filtered by agent: ${filterAgent})`}
                </Text>
            </Box>
        );
    }

    return (
        <Box borderStyle="round" borderColor="cyan" padding={1} flexDirection="column">
            <Box marginBottom={1}>
                <Text color="cyan" bold>
                    📜 Event Stream ({displayEvents.length}
                    {filteredEvents.length !== events.length && `/${events.length}`})
                    {filterType && ` - ${filterType}`}
                    {filterAgent && ` - ${filterAgent}`}
                </Text>
            </Box>

            <Box flexDirection="column">
                {displayEvents.map((event, index) => (
                    <Box key={`${event.timestamp}-${index}`} marginBottom={1}>
                        {showTimestamps && (
                            <Box width={12}>
                                <Text color="gray" dimColor>
                                    {formatTimestamp(event.timestamp)}
                                </Text>
                            </Box>
                        )}

                        <Box width={3}>
                            <Text>{getEventIcon(event.type)}</Text>
                        </Box>

                        <Box width={20}>
                            <Text color={getEventColor(event.type)}>
                                {event.type}
                            </Text>
                        </Box>

                        {event.agent_id && (
                            <Box width={18}>
                                <Text color="blue">
                                    {event.agent_id}
                                </Text>
                            </Box>
                        )}

                        {event.quest_id && (
                            <Box width={15}>
                                <Text color="magenta">
                                    {event.quest_id}
                                </Text>
                            </Box>
                        )}

                        <Box>
                            <Text color="gray">
                                {formatEventData(event.data)}
                            </Text>
                        </Box>
                    </Box>
                ))}
            </Box>

            {filteredEvents.length > maxEvents && (
                <Box marginTop={1}>
                    <Text color="gray" dimColor>
                        ... and {filteredEvents.length - maxEvents} more events
                    </Text>
                </Box>
            )}
        </Box>
    );
};