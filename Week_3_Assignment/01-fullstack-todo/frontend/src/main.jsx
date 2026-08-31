import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,useNavigate} from 'react-router-dom';
import axios from 'axios';
import './style.css';
const API='http://localhost:5001/api';
function App(){const nav=useNavigate(); const [token,setToken]=useState(localStorage.getItem('token')); const [mode,setMode]=useState('login'); const [form,setForm]=useState({name:'',email:'',password:''}); const [tasks,setTasks]=useState([]); const [newTask,setNewTask]=useState(''); const [error,setError]=useState('');
 useEffect(()=>{if(token) load();},[token]);
 async function load(){try{const r=await axios.get(API+'/tasks',{headers:{Authorization:'Bearer '+token}});setTasks(r.data)}catch(e){setError(e.response?.data?.message||'Could not load tasks')}}
 async function auth(e){e.preventDefault();setError('');try{const r=await axios.post(API+'/auth/'+mode,form);localStorage.setItem('token',r.data.token);setToken(r.data.token)}catch(e){setError(e.response?.data?.message||'Request failed')}}
 async function add(e){e.preventDefault();if(!newTask.trim())return;const r=await axios.post(API+'/tasks',{title:newTask},{headers:{Authorization:'Bearer '+token}});setTasks([r.data,...tasks]);setNewTask('')}
 async function toggle(t){const r=await axios.put(API+'/tasks/'+t._id,{completed:!t.completed},{headers:{Authorization:'Bearer '+token}});setTasks(tasks.map(x=>x._id===t._id?r.data:x))}
 async function remove(id){await axios.delete(API+'/tasks/'+id,{headers:{Authorization:'Bearer '+token}});setTasks(tasks.filter(x=>x._id!==id))}
 function logout(){localStorage.removeItem('token');setToken(null);setTasks([]);nav('/')}
 if(!token)return <main className="center"><form className="card" onSubmit={auth}><h1>My Tasks</h1>{mode==='register'&&<input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>}<input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button>{mode==='login'?'Login':'Create account'}</button><p className="error">{error}</p><a onClick={()=>setMode(mode==='login'?'register':'login')}>{mode==='login'?'Create an account':'Back to login'}</a></form></main>;
 return <main><header><h1>My Tasks</h1><button onClick={logout}>Logout</button></header><section className="card"><form onSubmit={add} className="row"><input value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="What needs to be done?"/><button>Add</button></form>{error&&<p className="error">{error}</p>}{tasks.map(t=><div className="task" key={t._id}><input type="checkbox" checked={t.completed} onChange={()=>toggle(t)}/><span className={t.completed?'done':''}>{t.title}</span><button onClick={()=>remove(t._id)}>Delete</button></div>)}{!tasks.length&&<p>No tasks yet.</p>}</section></main>}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
