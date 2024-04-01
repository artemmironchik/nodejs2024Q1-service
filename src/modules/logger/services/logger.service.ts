import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';
import { createWriteStream, WriteStream } from 'fs';
import { Request, Response } from 'express';
import { stat } from 'fs/promises';

@Injectable()
export class LoggerService implements NestLoggerService {
  private logFileStream: WriteStream;
  private readonly logLevel: number;
  private readonly logFileSizeLimitKB: number;
  private readonly filePath: string = 'app.log';

  constructor() {
    this.logFileStream = createWriteStream(this.filePath, { flags: 'a' });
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

    await this.logToFile(log);
  }

  async log(message: any, context?: string) {
    if (this.isLogLevelEnabled(2)) {
      await this.logToFile(`[Info] [${context}] ${message}`);
    }
  }

  async error(message: any, trace?: string, context?: string) {
    if (this.isLogLevelEnabled(0)) {
      await this.logToFile(
        `[Error] [${context}] ${message} | Stack trace: ${trace}`,
      );
    }
  }

  async warn(message: any, context?: string) {
    if (this.isLogLevelEnabled(1)) {
      await this.logToFile(`[Warn] [${context}] ${message}`);
    }
  }

  async debug(message: any, context?: string) {
    if (this.isLogLevelEnabled(3)) {
      await this.logToFile(`[Debug] [${context}] ${message}`);
    }
  }

  private async logToFile(message: string) {
    await this.checkLogFileSize();

    this.logFileStream.write(`${message}\n`);
  }

  private async checkLogFileSize() {
    const stats = await stat(this.filePath);
    const fileSizeInKB = stats.size / 1024;

    if (fileSizeInKB >= this.logFileSizeLimitKB) {
      this.rotateLogFile();
    }
  }

  private rotateLogFile() {
    this.logFileStream.end();
    this.logFileStream = createWriteStream(this.filePath, { flags: 'a' });
  }

  private isLogLevelEnabled(level: number): boolean {
    return this.logLevel >= level;
  }
}
