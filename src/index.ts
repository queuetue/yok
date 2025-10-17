// Yok - EvoDevo Runtime Monitor
// Main exports for both terminal (Ink) and web usage

// Types
export * from './types/runtime.js';

// Core monitoring logic
export { RuntimeMonitor } from './lib/monitor.js';
export { ConnectionManager } from './lib/connection.js';

// React components (work in both Ink and web contexts)
export { RuntimeStatus } from './components/RuntimeStatus.js';
export { AgentList } from './components/AgentList.js';
export { EventStream } from './components/EventStream.js';
export { MetricsChart } from './components/MetricsChart.js';

// Main terminal app
export { App as TerminalApp } from './components/App.js';

// CLI entry point
export { main as startCLI } from './cli.js';