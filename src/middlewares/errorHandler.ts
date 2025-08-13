import { NotFoundError } from '../errors/notFoundError';
import { NextFunction, Request, Response } from 'express';

interface CastError extends Error {
	kind: string;
}
interface NoEntryError extends Error {
	code: 'ENOENT';
}

export function errorHandler(
	err: Error,
	req: Request,
	res: Response,
	next: NextFunction
) {
	console.error(err);

	// Incorrect ID (example, Mongoose CastError)
	if (err.name === 'CastError' && (err as CastError).kind === 'ObjectId') {
		return res.status(400).json({ message: 'Invalid ID format' });
	}

	// Mongoose ValidationError
	if (err.name === 'ValidationError') {
		return res.status(400).json({ message: err.message });
	}

	// JSON SyntaxError
	if (err instanceof SyntaxError && 'body' in err) {
		return res
			.status(400)
			.json({ message: `Invalid JSON format: ${err.message}` });
	}

	// Custom NotFound error
	if (err instanceof NotFoundError) {
		return res.status(404).json({ message: err.message });
	}

	// No entry file Error
	if ((err as NoEntryError).code === 'ENOENT') {
		return res.status(404).json({ message: `File does not exist` });
	}

	// Any other error
	res.status(500).json({ message: 'Internal Server Error' });
}
