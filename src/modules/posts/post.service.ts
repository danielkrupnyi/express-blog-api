import fileService from '../files/file.service';
import { NotFoundError } from '../../errors/notFoundError';
import Post from './post.model';
import { IPost, IPostUpdate } from './post.types';
import { UploadedFile } from 'express-fileupload';

class PostService {
	async create(post: IPost, picture: UploadedFile) {
		const fileName = await fileService.upload(picture);
		return await Post.create({ ...post, picture: fileName });
	}

	async getAll() {
		return await Post.find({});
	}

	async getOne(postId: string) {
		const post = await Post.findById(postId);

		if (!post) {
			throw new NotFoundError('Post not found');
		}

		return post;
	}

	async update(post: IPostUpdate) {
		const updatedPost = await Post.findByIdAndUpdate(post._id, post, {
			new: true,
		});

		return updatedPost;
	}

	async delete(postId: string) {
		const post = await Post.findByIdAndDelete(postId);

		if (!post) {
			throw new NotFoundError('Post not found');
		}

		if (post.picture) {
			await fileService.delete(post.picture);
		}

		return post;
	}
}

export default new PostService();
