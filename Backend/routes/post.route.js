import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import upload from "../middlewares/multer.js";
import { addcomment, addnewpost, bookmarkPost, deletePost, dislikePost, getAllpost, getCommentsofPost, getuserpost, likePost } from "../controllers/post.controller.js";

const router = express.Router();

router.route('/addpost').post(isAuthenticated, upload.single('image'), addnewpost);
router.route('/all').get(isAuthenticated, getAllpost);
router.route('/userpost/all').get(isAuthenticated, getuserpost);
router.route('/:id/like').post(isAuthenticated, likePost);
router.route('/:id/dislike').post(isAuthenticated, dislikePost);
router.route('/:id/comment').post(isAuthenticated, addcomment);
router.route('/:id/comment/all').post(isAuthenticated, getCommentsofPost);
router.route('/delete/:id').delete(isAuthenticated, deletePost);
router.route('/:id/bookmark').post(isAuthenticated, bookmarkPost);


export default router;
 
 