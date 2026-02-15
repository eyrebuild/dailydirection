import  * as getTasksApi from './api/get-tasks';
import * as util from './lib/util';

function DailyDirection(): void {
    let apiChoice: number = 0;

    console.log("Welcome to Daily Direction!");
    util.rl.question("Enter an option (1: Get Tasks, 2: Add Task, 3: Update Task, 4: Delete Task): ", (option: string) => {
        apiChoice = Number(option);
        util.rl.close();
    });
    console.log(`Option selected: ${apiChoice}`);
    switch (apiChoice) {
        case 1:
            getTasksApi.handler();
            break;
        default:
            console.log("Invalid option. Please enter a number between 1 and 4.");
    }
}

// Main
((): void => {
    DailyDirection();
})();