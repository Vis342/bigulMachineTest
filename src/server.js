const app = require("./app");
const logger = require("./config/logger");

const port = app.get("port");

app
  .start()
  .then(() => {
    app.listen(port, () => {
      logger.info(`Server running on port ${port}`);
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    logger.error("Application failed to start.", { error });
    process.exit(1);
  });
