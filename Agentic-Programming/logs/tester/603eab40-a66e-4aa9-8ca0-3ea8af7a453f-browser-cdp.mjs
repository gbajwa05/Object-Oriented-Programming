import { writeFile } from 'node:fs/promises';

const [action, ...args] = process.argv.slice(2);
const targets = await (await fetch('http://127.0.0.1:9227/json/list')).json();
const target = targets.find((item) => item.type === 'page' && item.url.startsWith('http://127.0.0.1:4173/'));
if (!target) throw new Error('Game tab not found');

const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
});

let nextId = 0;
const pending = new Map();
const observed = [];
socket.addEventListener('message', (event) => {
    const data = JSON.parse(event.data);
    if (data.method === 'Runtime.exceptionThrown' || data.method === 'Log.entryAdded' || data.method === 'Runtime.consoleAPICalled') {
        observed.push(data);
    }
    if (!data.id || !pending.has(data.id)) return;
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    data.error ? reject(new Error(JSON.stringify(data.error))) : resolve(data.result);
});

function send(method, params = {}) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        socket.send(JSON.stringify({ id, method, params }));
    });
}

try {
    await send('Page.enable');
    await send('Page.bringToFront');
    if (action === 'screenshot') {
        const { data } = await send('Page.captureScreenshot', { format: 'png' });
        await writeFile(args[0], Buffer.from(data, 'base64'));
        console.log(`Screenshot saved: ${args[0]}`);
    } else if (action === 'click') {
        const x = Number(args[0]);
        const y = Number(args[1]);
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
        console.log(`Clicked: ${x}, ${y}`);
    } else if (action === 'key') {
        const key = args[0];
        await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key === 'Escape' ? 'Escape' : key });
        await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key === 'Escape' ? 'Escape' : key });
        console.log(`Key: ${key}`);
    } else if (action === 'evaluate') {
        const { result, exceptionDetails } = await send('Runtime.evaluate', {
            expression: args[0], returnByValue: true, awaitPromise: true
        });
        if (exceptionDetails) throw new Error(JSON.stringify(exceptionDetails));
        console.log(JSON.stringify(result.value));
    } else if (action === 'reload') {
        await send('Page.reload', { ignoreCache: true });
        console.log('Page reloaded');
    } else if (action === 'close') {
        await send('Browser.close');
        console.log('Browser closed');
    } else if (action === 'watchround') {
        await send('Runtime.enable');
        await send('Log.enable');
        await send('Page.reload', { ignoreCache: true });
        await new Promise((resolve) => setTimeout(resolve, 3000));
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 620, y: 650, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 620, y: 650, button: 'left', clickCount: 1 });
        await new Promise((resolve) => setTimeout(resolve, 15000));
        const { data } = await send('Page.captureScreenshot', { format: 'png' });
        await writeFile(args[0], Buffer.from(data, 'base64'));
        const storage = await send('Runtime.evaluate', { expression: "window.localStorage.getItem('coin-clicker-round-history-v1')", returnByValue: true });
        console.log(JSON.stringify({ storage: storage.result.value, observed }, null, 2));
    } else {
        throw new Error(`Unknown action: ${action}`);
    }
} finally {
    socket.close();
}
