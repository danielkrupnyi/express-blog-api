import { Router } from 'express';
import PostController from './post.controller';
import { validatePostBodyId } from '../../middlewares/validatePostBodyId';

const postRouter = Router();

postRouter.post('/', PostController.createPost);
postRouter.get('/:postId', PostController.getOnePost);
postRouter.get('/', PostController.getAllPosts);
postRouter.put('/', validatePostBodyId, PostController.updatePost);
postRouter.delete('/:postId', PostController.deletePost);

export default postRouter;
