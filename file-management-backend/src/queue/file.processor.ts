/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import * as fs from 'fs';
import pdfParse from 'pdf-parse';
import * as tesseract from 'node-tesseract-ocr'; // or tesseract.js
import * as Papa from 'papaparse';
import * as xlsx from 'xlsx';
import { PrismaService } from 'src/prisma/prisma.service';

@Processor('file-processing')
export class FileProcessor {
  constructor(private prisma: PrismaService) {}

  @Process()
  async handle(job: Job<{ fileId: number }>) {
    const { fileId } = job.data;
    const file = await this.prisma.file.findUnique({ where: { id: fileId } });
    if (!file) return;

    await this.log(fileId, 'info', 'Starting processing');

    try {
      // Update status -> processing
      await this.prisma.file.update({
        where: { id: fileId },
        data: { status: 'processing' },
      });

      const ext = file.filename.split('.').pop()?.toLowerCase() || '';

      let extracted: any = null;

      if (ext === 'pdf') {
        if (typeof file.filepath !== 'string') {
          throw new Error('Invalid file path');
        }
        const dataBuffer = fs.readFileSync(file.filepath);

        const data = await pdfParse(dataBuffer);
        extracted = { text: data.text };
      } else if (['png', 'jpg', 'jpeg', 'tiff', 'bmp'].includes(ext)) {
        const text = await tesseract.recognize(file.filepath, {});
        extracted = { text };
      } else if (ext === 'csv') {
        const csv = fs.readFileSync(file.filepath, 'utf8');
        const parsed = Papa.parse(csv, { header: true });
        extracted = { rows: parsed.data, errors: parsed.errors };
      } else if (['xls', 'xlsx'].includes(ext)) {
        const workbook = xlsx.readFile(file.filepath);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const json = xlsx.utils.sheet_to_json(sheet);
        extracted = { rows: json };
      } else {
        // unknown type: read as text
        extracted = { message: 'Unsupported type for extraction' };
      }

      // Save results
      await this.prisma.file.update({
        where: { id: fileId },
        data: { extractedResult: extracted, status: 'done' },
      });

      await this.log(fileId, 'info', 'Processing finished');
    } catch (err: any) {
      await this.prisma.file.update({
        where: { id: fileId },
        data: { status: 'failed', errorMessage: String(err.message || err) },
      });
      await this.log(fileId, 'error', 'Processing failed', {
        error: err.message || err,
      });
      throw err;
    }
  }

  private async log(
    fileId: number,
    level: 'info' | 'error',
    message: string,
    meta?: any,
  ) {
    await this.prisma.fileLog.create({
      data: {
        fileId,
        level,
        message,
        meta: meta || {},
      },
    });
  }
}
