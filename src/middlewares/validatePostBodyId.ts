import { Request, Response, NextFunction } from 'express';

export function validatePostBodyId(
	req: Request,
	res: Response,
	next: NextFunction
) {
	const { _id } = req.body;
	if (!_id) {
		return res.status(400).json({ message: 'Required Post ID' });
	}
	next();
}
