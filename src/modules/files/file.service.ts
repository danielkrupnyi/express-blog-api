import { UploadedFile } from 'express-fileupload';
import path from 'path';
import fs from 'fs/promises';
import * as uuid from 'uuid';

class FileService {
	async upload(file: UploadedFile) {
		const fileName = uuid.v4() + '.jpg';
		const dirPath = path.resolve('static');

		await fs.mkdir(dirPath, { recursive: true });

		const filePath = path.resolve('static', fileName);

		await new Promise<void>((resolve, reject) => {
			// TODO Add errorHandler checking
			file.mv(filePath, err => (err ? reject(err) : resolve()));
		});

		return fileName;
	}

	async delete(fileName: string) {
		const filePath = path.resolve('static', fileName);
		await fs.unlink(filePath);
		return fileName;
	}
}

export default new FileService();
