import { NextFunction, Request, Response } from 'express';
import PostService from './post.service';
import { UploadedFile } from 'express-fileupload';

class PostController {
	async createPost(req: Request, res: Response, next: NextFunction) {
		try {
			if (!req.files || !req.files.image) {
				return res
					.status(400)
					.json({ message: 'Image file is required' });
			}
			const post = await PostService.create(
				req.body,
				req.files.image as UploadedFile
			);
			res.status(200).json(post);
		} catch (err) {
			next(err);
		}
	}

	async getAllPosts(req: Request, res: Response) {
		try {
			const posts = await PostService.getAll();
			res.status(200).json(posts);
		} catch (err) {
			res.status(500).json({ message: err });
		}
	}

	async getOnePost(req: Request, res: Response, next: NextFunction) {
		try {
			const post = await PostService.getOne(req.params.postId);
			res.status(200).json(post);
		} catch (err) {
			next(err);
		}
	}

	async updatePost(req: Request, res: Response, next: NextFunction) {
		try {
			const post = await PostService.update(req.body);
			res.status(200).json(post);
		} catch (err) {
			next(err);
		}
	}

	async deletePost(req: Request, res: Response, next: NextFunction) {
		try {
			const post = await PostService.delete(req.params.postId);
			res.status(200).json(post);
		} catch (err) {
			next(err);
		}
	}
}

export default new PostController();
