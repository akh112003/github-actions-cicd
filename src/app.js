const http = require('node:http');

function createApp() {
    return http.createServer((req, res) => {

        if (req.url === '/health') {
            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                status: 'healthy',
                message: 'Application is running successfully'
            }));

        } else {
            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                application: 'GitHub Actions CI/CD Demo',
                message: 'Welcome to our first DevOps project!'
            }));
        }
    });
}

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    const server = createApp();

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = createApp;
