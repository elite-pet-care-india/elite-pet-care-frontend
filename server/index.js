import express from 'express'
import {DatabaseSync} from 'node:sqlite'
import {randomUUID,timingSafeEqual,createHash} from 'node:crypto'
const db=new DatabaseSync(process.env.DB_FILE||'bookings.db')
db.exec(`CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY,service TEXT,data TEXT,start INTEGER,finish INTEGER,status TEXT DEFAULT 'Pending',created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS capacity(service TEXT PRIMARY KEY,capacity INTEGER);
CREATE TABLE IF NOT EXISTS blocked(service TEXT,date TEXT,UNIQUE(service,date));
INSERT OR IGNORE INTO capacity VALUES('grooming',1),('boarding',5),('birthday',1),('training',4),('playtime',8);`)
const app=express();app.use(express.json({limit:'20kb'}))
const need={grooming:'pet groomingService time',boarding:'pet vaccination time endDate endTime pets food feeding emergency',birthday:'pet time package pets',training:'pet training challenges experience',playtime:'pet time package pets social'}
const at=(d,t)=>Date.parse(`${d}T${t}:00+05:30`)
const overlap=(s,a,b,skip='')=>db.prepare("SELECT data FROM bookings WHERE service=? AND status!='Cancelled' AND start<? AND finish>? AND id!=?").all(s,b,a,skip).reduce((n,r)=>{const d=JSON.parse(r.data);return n+(['boarding','playtime'].includes(s)?+d.pets:1)},0)
const full=(s,a,b,d,skip)=>overlap(s,a,b,skip)+(['boarding','playtime'].includes(s)?+d.pets:1)>db.prepare('SELECT capacity FROM capacity WHERE service=?').get(s).capacity
app.post('/api/bookings',(req,res)=>{
 const {service:s,data:d={}}=req.body||{},bad=(m,c=400)=>res.status(c).json({error:m})
 if(!Object.hasOwn(need,s))return bad('Unknown service')
 if(Object.values(d).some(v=>typeof v!=='string'||v.length>1000))return bad('Invalid details')
 for(const f of ['parent','mobile','email','breed','age','gender','date',...need[s].split(' ')])if(!d[f]?.trim())return bad(`Missing: ${f}`)
 if(!/^(\+91[ -]?)?[6-9]\d{9}$/.test(d.mobile))return bad('Enter a valid mobile number')
 if(!/^\S+@\S+\.\S+$/.test(d.email))return bad('Enter a valid email')
 if(d.pets&&!/^[1-9]\d?$/.test(d.pets))return bad('Enter a valid number of pets')
 const max={'Mini Paw Party':5,'Premium Paw Celebration':8,'Royal Paw Celebration':10},hours={'Paw Play':1,'Happy Paws':2,'Ultimate Paws':3}
 if(s==='birthday'&&!max[d.package])return bad('Choose a package')
 if(s==='birthday'&&+d.pets>max[d.package])return bad('Too many pets for this package')
 if(s==='playtime'&&!hours[d.package])return bad('Choose a duration')
 const a=at(d.date,s==='training'?'07:00':d.time)
 const b=s==='training'?at(d.date,'09:00'):s==='boarding'?at(d.endDate,d.endTime):a+(hours[d.package]||1)*36e5
 if(!(b>a))return bad(s==='boarding'?'Check-out must be after check-in':'Invalid date or time')
 const today=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'})
 if(d.date<today||(s!=='training'&&a<Date.now()))return bad('Choose a future date and time')
 if(s==='training'&&[0,6].includes(new Date(d.date+'T00:00Z').getUTCDay()))return bad('Training runs Monday to Friday')
 const last=s==='boarding'?d.endDate:d.date
 if(db.prepare('SELECT 1 FROM blocked WHERE service=? AND date BETWEEN ? AND ?').get(s,d.date,last))return bad('Closed on the selected date',409)
 if(full(s,a,b,d))return bad('That slot is full. Please choose another.',409)
 const id='EPC-'+randomUUID().slice(0,8).toUpperCase()
 db.prepare('INSERT INTO bookings(id,service,data,start,finish) VALUES(?,?,?,?,?)').run(id,s,JSON.stringify(d),a,b)
 res.status(201).json({id})})
const h=x=>createHash('sha256').update(x).digest()
app.use('/api/admin',(req,res,next)=>{const p=process.env.ADMIN_PASSWORD;if(p&&timingSafeEqual(h(req.get('authorization')||''),h('Bearer '+p)))return next();res.status(401).json({error:'Not authorised'})})
app.get('/api/admin',(q,res)=>res.json({bookings:db.prepare('SELECT * FROM bookings ORDER BY created DESC').all().map(b=>({...b,data:JSON.parse(b.data)})),capacity:db.prepare('SELECT * FROM capacity').all(),blocked:db.prepare('SELECT * FROM blocked').all()}))
app.post('/api/admin/status',(req,res)=>{const {id,status}=req.body,r=db.prepare('SELECT * FROM bookings WHERE id=?').get(id)
 if(!r||!['Pending','Confirmed','Cancelled','Completed'].includes(status))return res.status(400).json({error:'Invalid update'})
 if(r.status==='Cancelled'&&status!=='Cancelled'&&full(r.service,r.start,r.finish,JSON.parse(r.data),id))return res.status(409).json({error:'Slot is now full'})
 db.prepare('UPDATE bookings SET status=? WHERE id=?').run(status,id);res.json({ok:true})})
app.post('/api/admin/availability',(req,res)=>{const {service,capacity,blocked}=req.body
 if(!Object.hasOwn(need,service))return res.status(400).json({error:'Unknown service'})
 if(/^\d+$/.test(capacity))db.prepare('UPDATE capacity SET capacity=? WHERE service=?').run(+capacity,service)
 if(blocked)db.prepare('INSERT OR IGNORE INTO blocked VALUES(?,?)').run(service,blocked)
 res.json({ok:true})})
app.use(express.static('dist'));app.get('*',(q,res)=>res.sendFile('dist/index.html',{root:'.'}))
app.listen(process.env.PORT||4000,()=>console.log('API ready'))
