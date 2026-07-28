export interface LogContext {
  requestId?: string;
  userId?: string;
  route?: string;
  [key: string]: unknown;
}

export class Logger {
  private static formatMessage(
    level: "info" | "warn" | "error" | "debug",
    message: string,
    context?: LogContext,
  ) {
    const timestamp = new Date().toISOString();
    const logData = {
      timestamp,
      level,
      message,
      environment: process.env.NODE_ENV || "development",
      ...context,
    };
    return JSON.stringify(logData);
  }

  static info(message: string, context?: LogContext) {
    console.log(Logger.formatMessage("info", message, context));
  }

  static warn(message: string, context?: LogContext) {
    console.warn(Logger.formatMessage("warn", message, context));
  }

  static error(message: string, error?: unknown, context?: LogContext) {
    const errorDetails =
      error instanceof Error
        ? {
            errorName: error.name,
            errorMessage: error.message,
            stack: error.stack,
          }
        : { error };

    console.error(Logger.formatMessage("error", message, { ...context, ...errorDetails }));
  }

  static debug(message: string, context?: LogContext) {
    if (process.env.NODE_ENV !== "production" || process.env.LOG_LEVEL === "debug") {
      console.debug(Logger.formatMessage("debug", message, context));
    }
  }
}
