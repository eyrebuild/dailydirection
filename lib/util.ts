import * as fs from 'fs';
import * as path from 'path';
import * as readline from 'readline';
import * as model from '../models/task';

/**
 * Retrieves tasks from a JSON file.
 * @return {model.Task[]} An array of Task objects.
 */
export function readTasks(key: string): model.Task[] {
    const filePath = '';
    try {
        filePath.concat(path.join(process.cwd(), 'data', `${key}.json`));
        if (!fs.existsSync(filePath)) {
            console.log(`getTasks: File not found at ${filePath}`);
            return [];
        }

        const fileData = fs.readFileSync(filePath, 'utf8').trim();
        if (!fileData) {
            console.log(`getTasks: No data found in ${filePath}`);
            return [];
        }

        return buildTasks(fileData);
    } catch (err) {
        console.error(`getTasks: failed to read ${filePath}`, err);
        return [];
    }
}

/**
 * Given a JSON string, parses it and constructs an array of Task objects.
 * @param fileData 
 * @returns Tasks[]
 */
export function buildTasks(fileData: string): model.Task[] {
    try {
        const parsed = JSON.parse(fileData);
        if (!Array.isArray(parsed)) {
            console.log(`getTasks: Invalid Schema`);
            return [];
        }

        return parsed.map((t: any) => ({
            id: String(t.id ?? ''),
            title: String(t.title ?? ''),
            description: String(t.description ?? ''),
            acceptanceCriteria: Array.isArray(t.acceptanceCriteria)
                ? t.acceptanceCriteria.map((c: any) => ({ criteria: String(c.criteria ?? ''), status: Boolean(c.status) }))
                : [],
            priority: Number(t.priority ?? 0),
            status: (t.status as model.TaskStatus) ?? 'To Do',
            createDate: t.createDate ? new Date(t.createDate) : new Date(0),
            dateCompleted: t.dateCompleted ? new Date(t.dateCompleted) : undefined,
            dueDate: t.dueDate ? new Date(t.dueDate) : new Date(0),
        }));
    } catch (err) {
        console.error(`getTasks: failed to parse tasks`, err);
        return [];
    }
}

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});