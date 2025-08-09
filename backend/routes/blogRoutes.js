import express from 'express';
import { addBlog, deleteBlog, getBlogs, updateBlog } from '../controllers/blogControllers.js';

const router = express.Router();

router.post('/addblog',addBlog)
router.get('/getblogs',getBlogs)
router.put("/updateblog/:id",updateBlog)
router.delete("/deleteblog/:id",deleteBlog)
export default router;
