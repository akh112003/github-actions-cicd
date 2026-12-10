const { test } = require('node:test');
const assert = require('node:assert');
const createApp = require('../src/app');

test('Application should return a welcome message', async (t) => {

    const server = createApp();

    await new Promise(resolve => server.listen(0, resolve));

    const response = await fetch(`http://localhost:${server.address().port}`);

    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.application, 'GitHub Actions CI/CD Demo');

    await new Promise(resolve => server.close(resolve));
});

test('Health endpoint should return healthy status', async (t) => {

    const server = createApp();

    await new Promise(resolve => server.listen(0, resolve));

    const response = await fetch(`http://localhost:${server.address().port}/health`);

    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.status, 'healthy');

    await new Promise(resolve => server.close(resolve));
});
