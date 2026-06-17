export class ApplicationException extends Error {
  constructor(message, statusCode, cause) {
    super(message, { cause });

    this.name = this.constructor.name;
    this.statusCode = statusCode;

    Error.captureStackTrace(this, this.constructor);
  }
}