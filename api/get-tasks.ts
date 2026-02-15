import * as util from '../lib/util';
import * as model from '../models/task';

export function handler(): void {
    const tasks: model.Task[] = [];

    util.rl.question("Enter user ID: ", (userId: string) => {
        console.log(`User ID entered: ${userId}`);
        tasks.push(...util.readTasks(userId));
        util.rl.close();
    });
    
    console.log(`Tasks retrieved: ${tasks.length}`);
}


