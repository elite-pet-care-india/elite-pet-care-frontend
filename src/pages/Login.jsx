import {useState} from 'react'
import {Navigate} from 'react-router-dom'
import {Eye,EyeOff} from 'lucide-react'
import {api,useAuth,GoogleButton} from '../services/api'

const titles={login:'Login',verify:'Verify Email',forgot:'Forgot Password',reset:'Enter Code',newpw:'New Password'}
const buttons={login:'Login',verify:'Verify',forgot:'Send Code',reset:'Verify',newpw:'Save Password'}

export default function Login(){
 const {user,setUser}=useAuth()
 const [mode,setMode]=useState('login'),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[confirm,setConfirm]=useState(''),[code,setCode]=useState('')
 const [show,setShow]=useState(false),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[info,setInfo]=useState('')
 if(user)return <Navigate to={user.admin?'/admin/dashboard':sessionStorage.getItem('returnTo')||'/'} replace/>
 const go=(m,message='')=>{setMode(m);setErr('');setInfo(message);setPassword('');setConfirm('')}
 const run=async fn=>{setBusy(true);setErr('');try{await fn()}catch(x){setErr(x.message)}setBusy(false)}
 const submit=e=>{e.preventDefault();run(async()=>{
  if(mode==='forgot'){await api('/auth/forgot','POST',{email});setCode('');go('reset','If this email is registered, a code has been sent.')}
  else if(mode==='reset'){await api('/auth/check','POST',{email,code});go('newpw','Code verified. Create your new password.')}
  else if(mode==='newpw'){
   if(password!==confirm)throw Error('Passwords do not match')
   setUser((await api('/auth/verify','POST',{email,code,password,purpose:'reset'})).user)
  }else if(mode==='verify')setUser((await api('/auth/verify','POST',{email,code,purpose:'register'})).user)
  else{
   const r=await api('/auth/login','POST',{email,password})
   if(r.otpSent){setCode('');setMode('verify');setInfo('Enter the code sent to '+email)}else setUser(r.user)
  }
 })}
 const resend=()=>run(async()=>{await api(mode==='verify'?'/auth/login':'/auth/forgot','POST',{email,password});setInfo('A new code has been sent.')})
 const askCode=mode==='verify'||mode==='reset'
 const passwordBox=(label,value,set)=><label className="block">{label}
  <span className="relative block"><input type={show?'text':'password'} required minLength={8} autoComplete={mode==='login'?'current-password':'new-password'} className="field pr-11" value={value} onChange={e=>set(e.target.value)}/>
  <button type="button" aria-label={show?'Hide password':'Show password'} onClick={()=>setShow(!show)} className="absolute right-3 top-3">{show?<EyeOff size={20}/>:<Eye size={20}/>}</button></span></label>
 return <div className="mx-auto max-w-md px-4 py-10"><div className="card space-y-4">
  <h1 className="text-center text-4xl">{titles[mode]}</h1>
  {info&&<p role="status" className="text-center">{info}</p>}
  <form onSubmit={submit} className="space-y-3">
   <label className="block">Email Address<input type="email" required autoComplete="email" className="field" value={email} readOnly={askCode||mode==='newpw'} onChange={e=>setEmail(e.target.value)}/></label>
   {askCode&&<label className="block">6-digit code<input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required className="field" value={code} onChange={e=>setCode(e.target.value)}/></label>}
   {mode==='login'&&passwordBox('Password',password,setPassword)}
   {mode==='newpw'&&<>{passwordBox('New Password',password,setPassword)}{passwordBox('Confirm Password',confirm,setConfirm)}</>}
   {mode==='login'&&<button type="button" className="underline" onClick={()=>go('forgot')}>Forgot Password?</button>}
   {err&&<p role="alert" className="text-red-700">{err}</p>}
   <button className="btn w-full" disabled={busy}>{busy?'Please wait...':buttons[mode]}</button>
  </form>
  {askCode&&<button type="button" className="mr-4 underline" disabled={busy} onClick={resend}>Resend code</button>}
  {mode!=='login'&&<button type="button" className="underline" onClick={()=>go('login')}>Back to login</button>}
  {mode==='login'&&<><p className="text-center">or</p><div className="flex justify-center"><GoogleButton/></div></>}
 </div></div>
}