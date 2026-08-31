const Task=require('../models/Task');
async function list(req,res){const q={user:req.user.id};if(req.query.status&&req.query.status!=='all')q.status=req.query.status;if(req.query.priority&&req.query.priority!=='all')q.priority=req.query.priority;res.json(await Task.find(q).sort({createdAt:-1}));}
async function create(req,res){if(!req.body.title?.trim())return res.status(400).json({message:'Title is required'});res.status(201).json(await Task.create({...req.body,user:req.user.id}));}
async function update(req,res){const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.user.id},req.body,{new:true,runValidators:true});if(!task)return res.status(404).json({message:'Task not found'});res.json(task)}
async function remove(req,res){const task=await Task.findOneAndDelete({_id:req.params.id,user:req.user.id});if(!task)return res.status(404).json({message:'Task not found'});res.json({message:'Task deleted'})}
module.exports={list,create,update,remove};
