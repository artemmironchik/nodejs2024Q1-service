import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';
import { createWriteStream, WriteStream } from 'fs';
import { Request, Response } from 'express';
import { stat } from 'fs/promises';

@Injectable()
export class LoggerService implements NestLoggerService {
  private logFileStream: WriteStream;
  private errorFileStream: WriteStream;
  private readonly logLevel: number;
  private readonly logFileSizeLimitKB: number;
  private readonly appLogsPath: string = 'app.log';
  private readonly errorLogsPath: string = 'error.log';

  constructor() {
    this.logFileStream = createWriteStream(this.appLogsPath, { flags: 'a' });
    this.errorFileStream = createWriteStream(this.errorLogsPath, {
      flags: 'a',
    });
    this.logLevel = parseInt(process.env.LOG_LEVEL, 10) || 10;
    this.logFileSizeLimitKB =
      Number(process.env.LOG_FILE_SIZE_LIMIT_KB) || 1024;
  }

  async logReq(req: Request, res: Response, responseTime: number) {
    const { method, originalUrl, body, query, params } = req;
    const { statusCode } = res;

    const log = `[Request] Method: ${method} | URL: ${originalUrl} | Query: ${JSON.stringify(
      query,
    )} | Params: ${params} | Body: ${JSON.stringify(
      body,
    )} | Status: ${statusCode} | Response time: ${responseTime}`;

    await this.logToFile(log, this.appLogsPath);
  }

  async log(message: any, context?: string) {
    if (this.isLogLevelEnabled(2)) {
      await this.logToFile(`[Info] [${context}] ${message}`, this.appLogsPath);
    }
  }

  async error(message: any, trace?: string, context?: string) {
    if (this.isLogLevelEnabled(0)) {
      await this.logToFile(
        `[Error] [${context}] ${message} | Stack trace: ${trace}`,
        this.errorLogsPath,
      );
    }
  }

  async warn(message: any, context?: string) {
    if (this.isLogLevelEnabled(1)) {
      await this.logToFile(`[Warn] [${context}] ${message}`, this.appLogsPath);
    }
  }

  async debug(message: any, context?: string) {
    if (this.isLogLevelEnabled(3)) {
      await this.logToFile(`[Debug] [${context}] ${message}`, this.appLogsPath);
    }
  }

  private async logToFile(message: string, path: string) {
    await this.checkLogFileSize(path);

    const stream = path.includes('error')
      ? this.errorFileStream
      : this.logFileStream;

    stream.write(`${message}\n`);
  }

  private async checkLogFileSize(path: string) {
    const stats = await stat(path);
    const fileSizeInKB = stats.size / 1024;

    if (fileSizeInKB >= this.logFileSizeLimitKB) {
      this.rotateLogFile(path);
    }
  }

  private rotateLogFile(path: string) {
    let stream = path.includes('error')
      ? this.errorFileStream
      : this.logFileStream;

    stream.end();
    stream = createWriteStream(this.appLogsPath, { flags: 'a' });
  }

  private isLogLevelEnabled(level: number): boolean {
    return this.logLevel >= level;
  }
}
