import React, { useState } from 'react'
import { Dialog, DialogContent, DialogTrigger } from './dialog'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'
import { Link } from 'react-router-dom'
import { MoreHorizontal } from 'lucide-react'
import { Button } from './button'
import { useDispatch, useSelector } from 'react-redux'
import Comment from './Comment'

const CommentDialog = ({ open, setOpen }) => {
  const[text, settext]=useState("");
  const{selectedPost}= useSelector(store=>store.post);  
  const[comment, setcomment]= useState([]);
  const dispatch= useDispatch();

  const changeEventHandler= (e) => {
    const inputtext= e.target.value;
    if(inputtext.trim()){
      settext(inputtext);
    }else{
      settext("");
    }
  }

  const setMessageHandler= async() => {
    alert(text);
  }
  return (
    <Dialog open={open}>
      <DialogContent onInteractOutside={() => setOpen(false)} className="max-w-5xl p-0 flex flex-col">
        <div className="flex flex-1">
          <div className='w-1/2'>
            <img
              src={selectedPost?.image}
              alt="post_img"
              className='w-full h-full object-cover rounded-l-lg'
            />

          </div>

          <div className='w-1/2 flex flex-col justify-between'>
            <div className='flex items-center justify-between p-4'>
              <div className="flex gap-3 items-center">
                <Link>
                <Avatar>
                  <AvatarImage src={selectedPost?.author.profilePicture} />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </Link>
              <div>
                <Link className='font-semibold text-xs'>{selectedPost?.author.username}</Link>
              
              </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <MoreHorizontal/>
                </DialogTrigger>
                <DialogContent className='flex flex-col text-xs text-center items-center'>
                  <div className='cursor-pointer w-full font-bold  text-[#ED4956]'>
                    Unfollow
                  </div>
                  <div className='cursor-pointer w-full'>
                    Add to favourites
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <hr/>
            <div className='flex-1 overflow-y-auto max-h-96 p-4'>
              {
                comment.map((comment) => <Comment key={comment._id} comment={comment} />)
              }
            </div>
            <div className='p-4'>
              <div className='flex items-center gap-2'>
              <input type="text" value={text} onChange={changeEventHandler} placeholder="Add a comment..." className='w-full outline-none border border-gray-300 p-2 rounded'/>
              <Button onClick={setMessageHandler} variant='outline'>Send</Button>
              </div>
            </div>
          </div>

        </div>

      </DialogContent>
    </Dialog>
  )
}

export default CommentDialog
