import { Router } from 'express';
import fileController from './file.controller';

const fileRouter = Router();

fileRouter.post('/', fileController.uploadSingleFile);
fileRouter.delete('/:fileName', fileController.deleteFile);

export default fileRouter;
