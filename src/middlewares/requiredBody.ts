import { Request, Response, NextFunction } from 'express';

export function requireBodyUniversal(
	req: Request,
	res: Response,
	next: NextFunction
) {
	if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
		if (!req.body || Object.keys(req.body).length === 0) {
			return res
				.status(400)
				.json({ message: 'Request body is required' });
		}
	}
	next();
}
