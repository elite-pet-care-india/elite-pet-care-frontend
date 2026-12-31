import {readFileSync as read,writeFileSync as write} from 'node:fs'
const F='src/components/BookingForm.jsx',L='src/pages/Login.jsx'
let s=read(F,'utf8').replace(/\r\n/g,'\n')
function swap(find,add){if(!s.includes(find))throw Error('NOT FOUND: '+find);s=s.replace(find,()=>add)}
if(!s.includes('setAsk')){
 swap("const [advance,setAdvance]=useState(''),","const [ask,setAsk]=useState(false),[advance,setAdvance]=useState(()=>sessionStorage.getItem('adv-'+id)||''),")
 swap(" const today="," useEffect(()=>{sessionStorage.setItem('adv-'+id,advance)},[advance])\n useEffect(()=>{sessionStorage.removeItem('returnTo')},[])\n const today=")
 swap(" const submit=async e=>{e.preventDefault();setTried(true);setMsg(null);if(low)return\n  setBusy(true)",
  " const submit=e=>{e.preventDefault();setTried(true);setMsg(null);if(low)return\n  if(user)pay();else setAsk(true)}\n const pay=async()=>{\n  setBusy(true)")
 swap(" if(done)return"," // continue the booking as soon as they sign in\n useEffect(()=>{if(user&&ask){setAsk(false);pay()}},[user])\n\n if(done)return")
 const a=s.indexOf('   {user?<button'),b=s.indexOf('  </div>\n </form>')
 if(a<0||b<0)throw Error('NOT FOUND: button block')
 s=s.slice(0,a)+`   <button className="btn !py-2" disabled={busy}><PawPrint size={18}/>{busy?'Please wait...':'Confirm Booking'}</button>
   {ask&&!user&&<div role="dialog" aria-modal="true" aria-label="Sign in" className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4">
    <div className="card flex w-full max-w-sm flex-col items-center gap-3 !bg-ivory text-center">
     <h3 className="text-2xl">Sign in to continue</h3><p>Your details are saved.</p><GoogleButton/>
     <Link to="/login" className="underline" onClick={()=>sessionStorage.setItem('returnTo','/book?service='+id)}>Sign in with email</Link>
     <button type="button" className="underline" onClick={()=>setAsk(false)}>Cancel</button></div></div>}
`+s.slice(b)
 write(F,s);console.log('updated',F)
}
const l=read(L,'utf8'),old="'/admin/dashboard':'/'}"
if(l.includes(old)){write(L,l.replace(old,"'/admin/dashboard':sessionStorage.getItem('returnTo')||'/'}"));console.log('updated',L)}
console.log('Done')
