import express from 'express';
import postRouter from './modules/posts/post.route';
import fileUpload from 'express-fileupload';
import { requireBodyUniversal } from './middlewares/requiredBody';
import { errorHandler } from './middlewares/errorHandler';
import fileRouter from './modules/files/file.route';

const app = express();

app.use(express.json());
app.use(express.static('static'));
app.use(fileUpload({}));

app.use('/api/posts', requireBodyUniversal, postRouter);
app.use('/api/files', fileRouter);

app.use(errorHandler);

app.use((_, res) => {
	res.status(404).json({ message: 'Not Found' });
});

export default app;

// TODO Add JWT Authorization
