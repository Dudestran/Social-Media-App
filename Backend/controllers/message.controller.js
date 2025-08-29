import {Conversations} from "../model/conversation.model.js";
import { Message } from "../model/message.model.js";

export const sendMessage = async(req,res)=>{
    try{
       const senderId= req.id;
       const recieverId=req.params.id;
       const {message}=req.body;
       
       let conversation= await Conversations.findOne({
        participants:{$all:senderId, recieverId}
       }); 
       //establish conversation if not started yet
       if(!conversation){
        conversation= await Conversations.create({
            participants:[senderId,recieverId]
        })
       };
       const newMessage= await Message.create({
        senderId,
        recieverId,
        message
       });
       if(newMessage) conversation.messages.push(newMessage._id);
       await Promise.all([conversation.save(),newMessage.save()])

       //implement socket io for real time communication
       const recieverSocketId = getRecieverSocketId(recieverId);
       if(recieverSocketId){
        io.to(recieverSocketId).emit
       }


       return res.status(200).json({success:true, newMessage})
            }
    catch(error){
        console.log(error);
    }
}

export const getMessage= async(req,res)=>{
    try{
        const senderId = req.id;
        const recieverId=req.params.id;
        const conversation= await Conversations.find({
            participants:{$all: [senderId,recieverId]}
        });
        if(!conversation) return res.status(200).json({success:true, messages:[]});

        return res.status(200).json({success:true,messages:conversation?.messages})
    }
    catch(error){
        console.log(error);
    }
}