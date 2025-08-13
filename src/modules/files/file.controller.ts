import { NextFunction, Request, Response } from 'express';
import fileService from './file.service';
import { UploadedFile } from 'express-fileupload';

class FileController {
	async uploadSingleFile(req: Request, res: Response, next: NextFunction) {
		try {
			if (!req.files || !req.files.image) {
				return res
					.status(400)
					.json({ message: 'Image file is required' });
			}

			if (Array.isArray(req.files.image)) {
				return res
					.status(400)
					.json({ message: 'Only single file is required' });
			}

			const fileName = await fileService.upload(
				req.files.image as UploadedFile
			);

			res.status(200).json({
				message: `File created with following name: ${fileName}`,
			});
		} catch (err) {
			next(err);
		}
	}

	async deleteFile(req: Request, res: Response, next: NextFunction) {
		try {
			const fileName = await fileService.delete(req.params.fileName);
			res.status(200).json({
				message: `Deleted file: ${fileName}`,
			});
		} catch (err) {
			next(err);
		}
	}
}

export default new FileController();
