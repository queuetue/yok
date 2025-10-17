// Runtime monitoring types for EvoDevo
export interface RuntimeStatus {
    runtime_id: string;
    status: 'healthy' | 'degraded' | 'error' | 'starting' | 'stopping';
    active_agents: number;
    uptime: number;
    memory_usage: string;
    cpu_usage: string;
    timestamp: string;
    total_events: number;
}

export interface AgentState {
    agent_id: string;
    agent_type: string;
    status: 'active' | 'idle' | 'error' | 'terminated';
    position?: [number, number];
    energy?: number;
    last_update: string;
}

export interface RuntimeEvent {
    type: string;
    timestamp: string;
    agent_id?: string;
    quest_id?: string;
    scenario_id?: string;
    data?: Record<string, any>;
}

export interface RuntimeMetrics {
    timestamp: string;
    cpu_usage: number;
    memory_usage: number;
    active_agents: number;
    total_events: number;
    events_per_second: number;
}

export interface ConnectionConfig {
    runtime_id: string;
    host: string;
    port: number;
    protocol: 'nats' | 'mqtt' | 'http' | 'ws';
    auth?: {
        username?: string;
        password?: string;
        token?: string;
    };
}

export interface MonitorState {
    connected: boolean;
    runtime_status?: RuntimeStatus;
    agents: Record<string, AgentState>;
    recent_events: RuntimeEvent[];
    metrics_history: RuntimeMetrics[];
    error?: string;
}