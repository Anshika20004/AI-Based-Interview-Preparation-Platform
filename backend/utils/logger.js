const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../logs');

// Create logs directory if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

class Logger {
  constructor(filename) {
    this.filename = path.join(logsDir, filename);
  }

  log(level, message, data = {}) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level}] ${message} ${JSON.stringify(data)}\n`;

    fs.appendFileSync(this.filename, logMessage);
    console.log(logMessage);
  }

  info(message, data) {
    this.log('INFO', message, data);
  }

  error(message, error) {
    this.log('ERROR', message, { error: error.message, stack: error.stack });
  }

  debug(message, data) {
    if (process.env.NODE_ENV === 'development') {
      this.log('DEBUG', message, data);
    }
  }

  warn(message, data) {
    this.log('WARN', message, data);
  }
}

const appLogger = new Logger('app.log');
const errorLogger = new Logger('error.log');

module.exports = { appLogger, errorLogger, Logger };
