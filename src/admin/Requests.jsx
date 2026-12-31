import {useEffect,useState} from 'react'
import {api} from '../services/api'
export default function Requests(){
 const [rows,setRows]=useState([]),[err,setErr]=useState('')
 useEffect(()=>{api('/admin/enquiries').then(setRows).catch(e=>setErr(e.message))},[])
 return <section className="card"><h2 className="text-3xl">Popup requests</h2>
  {err&&<p role="alert">{err}</p>}{!err&&!rows.length&&<p>No requests yet.</p>}
  {rows.map(r=><p key={r.id}>{new Date(r.created_at).toLocaleString('en-IN')} - {r.name}, <a href={'tel:'+r.mobile}>{r.mobile}</a> - {r.pet} - {r.service}</p>)}
 </section>
}
