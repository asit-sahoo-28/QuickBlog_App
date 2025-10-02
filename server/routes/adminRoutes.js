
import express from 'express'
import { adminLogin, approveCommentId, getAllBlogsAdmin, getAllComments, getDashboard } from '../controllers/adminController.js';
import auth from '../middleware/auth.js';
import { deleteBlogById } from '../controllers/blogController.js';

const adminRouter=express.Router();

adminRouter.post('/login',adminLogin)
adminRouter.get('/comment',auth,getAllComments)
adminRouter.get('/blogs',getAllBlogsAdmin)
adminRouter.post('/delete-comment',deleteBlogById)
adminRouter.post('/approve-comment',approveCommentId)
adminRouter.get('/dashboard',getDashboard)


export default adminRouter;