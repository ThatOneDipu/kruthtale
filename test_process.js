const { isProcessRunning, killProcess } = require('./src/services/utils');

async function test() {
    console.log("Checking if notepad.exe is running...");
    const isRunning = await isProcessRunning("notepad.exe");
    console.log("Is notepad running?", isRunning);

    if (isRunning) {
        console.log("Attempting to kill notepad.exe...");
        const killed = await killProcess("notepad.exe");
        console.log("Was notepad killed?", killed);
    } else {
        console.log("Notepad not running, skipping kill test.");
    }
}

test().catch(console.error);
