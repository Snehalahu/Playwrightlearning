import { appendFileSync } from 'node:fs';
export class Logger {

    private readonly logs: string[] = [];

    private log(level: string, message: string): void {
        const timestamp = new Date().toISOString();
        const entry = `[${timestamp}] [${level}] ${message}`;
        this.logs.push(entry);
        console.log(entry);
        appendFileSync('execution.log', entry + '\n');
    }
    info(message: string): void {
        this.log('INFO', message);
    }
    warn(message: string): void {
        this.log('WARN', message);
    }
    error(message: string): void {
        this.log('ERROR', message);
    }
    debug(message: string): void {
        this.log('DEBUG', message);
    }
    getLogs(): string {
        return this.logs.join('\n');
    }
}