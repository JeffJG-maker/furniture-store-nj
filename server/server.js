const dns = require("node:dns");

// Configure DNS servers before loading the application.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const app = require("./src/app");
const connectDatabase = require("./src/config/database");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDatabase();

        app.listen(PORT, () => {
            console.log(`Furniture Store API running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Unable to start the server:", error.message);
        process.exit(1);
    }
};

startServer();