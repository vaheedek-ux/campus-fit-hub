import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, ChevronRight,
  CircleHelp, Clock3, Dumbbell, Flame, Footprints, GlassWater, LogOut, Menu,
  Plus, Salad, Settings2, ShieldCheck, Sparkles, Target, TrendingUp, Trophy,
  UserRound, Weight, X, Zap
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from './lib/supabase';

const plan = [
  { day:'Monday', focus:'PUSH DAY', title:'Chest · Shoulders · Triceps', time:'45–55 MIN', exercises:[['Push-ups','3 sets × 12 reps'],['Bench press','3 sets × 10 reps'],['Shoulder press','3 sets × 10 reps'],['Tricep dips','3 sets × 12 reps']] },
  { day:'Tuesday', focus:'PULL DAY', title:'Back · Biceps', time:'45–55 MIN', exercises:[['Lat pulldown','3 sets × 12 reps'],['Seated cable row','3 sets × 10 reps'],['Dumbbell curls','3 sets × 12 reps'],['Face pulls','3 sets × 15 reps']] },
  { day:'Wednesday', focus:'LEGS + CORE', title:'Quads · Hamstrings · Abs', time:'45–60 MIN', exercises:[['Squats','3 sets × 12 reps'],['Romanian deadlift','3 sets × 10 reps'],['Walking lunges','3 sets × 12 reps'],['Plank','3 sets × 40 sec']] },
  { day:'Thursday', focus:'UPPER BODY', title:'Chest · Back · Arms', time:'40–50 MIN', exercises:[['Incline dumbbell press','3 sets × 10 reps'],['One-arm row','3 sets × 10 reps'],['Lateral raises','3 sets × 15 reps'],['Hammer curls','3 sets × 12 reps']] },
  { day:'Friday', focus:'LOWER BODY', title:'Glutes · Legs · Core', time:'45–55 MIN', exercises:[['Goblet squats','3 sets × 12 reps'],['Hip thrusts','3 sets × 12 reps'],['Leg curls','3 sets × 12 reps'],['Dead bug','3 sets × 12 reps']] },
  { day:'Saturday', focus:'CONDITIONING', title:'Cardio · Mobility · Recovery', time:'30–40 MIN', exercises:[['Brisk walk / cycling','15 minutes'],['Mountain climbers','3 sets × 30 sec'],['Bodyweight circuit','3 rounds'],['Full-body stretching','10 minutes']] }
];
const todayName = new Intl.DateTimeFormat('en-US',{weekday:'long'}).format(new Date());
const todayPlan = plan.find(p=>p.day===todayName) || null;
const dateKey = new Date().toISOString().slice(0,10);

function AuthScreen(){
  const [mode,setMode]=useState('login');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [name,setName]=useState('');
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');
  async function submit(e){
    e.preventDefault(); setBusy(true); setNotice(''); setError('');
    try{
      if(mode==='signup'){
        const {error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name},emailRedirectTo:window.location.origin}});
        if(error) throw error;
        setNotice('Account created. Check your inbox to verify your email, then sign in.');
        setMode('login');
      }else if(mode==='login'){
        const {error}=await supabase.auth.signInWithPassword({email,password});
        if(error) throw error;
      }else{
        const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});
        if(error) throw error;
        setNotice('Password reset link sent. Check your email.');
      }
    }catch(err){setError(err.message || 'Something went wrong. Please try again.');}
    finally{setBusy(false);}
  }
  return <main className="auth-shell">
    <div className="auth-art"><div className="auth-orbit orbit-one"/><div className="auth-orbit orbit-two"/><div className="auth-art-copy"><span className="eyebrow">STUDENT FITNESS PLATFORM / 001</span><h1>BUILD<br/>YOUR<br/><em>STRENGTH.</em></h1><p>Train with purpose. Track your progress.<br/>Become your strongest self.</p><div className="auth-art-foot"><span>MON — SAT / TRAINING</span><span>01 — 06 / PROGRAM</span></div></div></div>
    <section className="auth-panel"><a className="brand" href="#"><span className="brand-mark">C</span><span>CAMPUS<span className="brand-light">FIT</span></span></a><div className="auth-form-wrap">
      <span className="eyebrow">WELCOME TO YOUR FITNESS ERA</span>
      <h2>{mode==='signup'?'Create your account':mode==='reset'?'Reset password':'Your next level starts here.'}</h2>
      <p className="muted">{mode==='signup'?'Join the campus fitness community.':mode==='reset'?'We’ll email you a secure reset link.':'Sign in to continue your journey.'}</p>
      <form onSubmit={submit} className="auth-form">
        {mode==='signup'&&<label>FULL NAME<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required autoComplete="name"/></label>}
        <label>EMAIL ADDRESS<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email"/></label>
        {mode!=='reset'&&<label>PASSWORD<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} required autoComplete={mode==='signup'?'new-password':'current-password'}/></label>}
        {mode==='login'&&<button type="button" className="text-button forgot" onClick={()=>{setMode('reset');setNotice('');setError('')}}>Forgot password?</button>}
        {notice&&<div className="notice success"><Check size={16}/>{notice}</div>}
        {error&&<div className="notice error">{error}</div>}
        <button className="primary-button full" disabled={busy}>{busy?'PLEASE WAIT…':mode==='signup'?'CREATE ACCOUNT':mode==='reset'?'SEND RESET LINK':'SIGN IN'} <ArrowUpRight size={17}/></button>
      </form>
      <div className="auth-switch">{mode==='signup'?'Already have an account?':"Don't have an account?"} <button className="text-button" onClick={()=>{setMode(mode==='signup'?'login':'signup');setNotice('');setError('')}}>{mode==='signup'?'Sign in':'Sign up'}</button></div>
      {mode==='reset'&&<button className="text-button back-link" onClick={()=>setMode('login')}>← Back to sign in</button>}
      <div className="auth-safe"><ShieldCheck size={15}/> Secure student accounts · Any email provider</div>
    </div><span className="auth-copyright">CAMPUS FIT © 2026</span></section>
  </main>;
}

function App(){
  const [session,setSession]=useState(null);
  const [loading,setLoading]=useState(true);
  const [section,setSection]=useState('overview');
  const [mobileNav,setMobileNav]=useState(false);
  const [profile,setProfile]=useState(null);
  const [workouts,setWorkouts]=useState([]);
  const [water,setWater]=useState(0);
  const [weight,setWeight]=useState('');
  const [meals,setMeals]=useState([]);
  const [challenges,setChallenges]=useState([]);
  const [toast,setToast]=useState('');
  const [mealText,setMealText]=useState('');
  const [mealType,setMealType]=useState('breakfast');
  const [metricNote,setMetricNote]=useState('');
  const [saving,setSaving]=useState(false);
  const user=session?.user;

  useEffect(()=>{
    if(!isSupabaseConfigured){setLoading(false);return;}
    supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false);});
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>{setSession(next);setLoading(false);});
    return ()=>subscription.unsubscribe();
  },[]);

  useEffect(()=>{if(user) loadDashboard();},[user?.id]);
  async function loadDashboard(){
    const [p,w,wa,m,c]=await Promise.all([
      supabase.from('profiles').select('*').eq('id',user.id).maybeSingle(),
      supabase.from('workout_logs').select('*').eq('user_id',user.id).order('workout_date',{ascending:false}).limit(50),
      supabase.from('water_logs').select('*').eq('user_id',user.id).eq('logged_on',dateKey).maybeSingle(),
      supabase.from('meal_logs').select('*').eq('user_id',user.id).gte('eaten_at',dateKey+'T00:00:00').order('eaten_at',{ascending:false}),
      supabase.from('challenges').select('*,challenge_progress(*)').eq('active',true)
    ]);
    if(p.data)setProfile(p.data);
    if(w.data)setWorkouts(w.data);
    if(wa.data)setWater(wa.data.glasses);
    if(m.data)setMeals(m.data);
    if(c.data)setChallenges(c.data);
  }
  function notify(message){setToast(message);window.setTimeout(()=>setToast(''),2600);}
  async function completeWorkout(day){
    setSaving(true);
    const existing=workouts.find(x=>x.workout_date===dateKey&&x.day_name===day);
    if(existing){notify('Today’s workout is already logged.');setSaving(false);return;}
    const item=plan.find(p=>p.day===day);
    const {data,error}=await supabase.from('workout_logs').insert({user_id:user.id,day_name:day,workout_name:item.title,exercises:item.exercises.map(([name,detail])=>({name,detail})),completed:true}).select().single();
    if(error)notify(error.message);else{setWorkouts(prev=>[data,...prev]);notify('Workout completed. Great work!');}
    setSaving(false);
  }
  async function changeWater(next){
    const safe=Math.max(0,Math.min(40,next));
    setWater(safe);
    const {error}=await supabase.from('water_logs').upsert({user_id:user.id,logged_on:dateKey,glasses:safe,updated_at:new Date().toISOString()},{onConflict:'user_id,logged_on'});
    if(error)notify(error.message);
  }
  async function addMeal(e){
    e.preventDefault();if(!mealText.trim())return;
    const {data,error}=await supabase.from('meal_logs').insert({user_id:user.id,meal_type:mealType,description:mealText.trim()}).select().single();
    if(error)notify(error.message);else{setMeals(prev=>[data,...prev]);setMealText('');notify('Meal added.');}
  }
  async function addWeight(e){
    e.preventDefault();const n=Number(weight);if(!n||n<1||n>500)return;
    const {error}=await supabase.from('body_metrics').insert({user_id:user.id,weight_kg:n,notes:metricNote});
    if(error)notify(error.message);else{setWeight('');setMetricNote('');notify('Weight saved.');}
  }
  async function joinChallenge(challenge){
    const {error}=await supabase.from('challenge_progress').insert({challenge_id:challenge.id,user_id:user.id});
    if(error)notify(error.code==='23505'?'You already joined this challenge.':error.message);else{notify('Challenge joined!');loadDashboard();}
  }
  async function signOut(){await supabase.auth.signOut();}
  const completedThisWeek=useMemo(()=>workouts.filter(w=>w.completed&&new Date(w.workout_date+'T12:00:00').getDay()!==0).length,[workouts]);
  const todayDone=workouts.some(w=>w.workout_date===dateKey&&w.completed);
  const greeting=profile?.full_name?.split(' ')[0]||user?.email?.split('@')[0]||'Athlete';

  if(loading)return <div className="loading-screen"><div className="brand-mark">C</div><span>LOADING CAMPUS FIT</span></div>;
  if(!isSupabaseConfigured)return <div className="setup-screen"><div className="brand"><span className="brand-mark">C</span>CAMPUS FIT</div><h1>Backend connection needed.</h1><p>Add the Supabase project URL and publishable key as Vercel environment variables to activate login and cloud sync.</p><code>VITE_SUPABASE_URL</code><code>VITE_SUPABASE_PUBLISHABLE_KEY</code></div>;
  if(!session)return <AuthScreen/>;

  const nav=[['overview','Overview',Activity],['workouts','Workouts',Dumbbell],['nutrition','Nutrition',Salad],['progress','My progress',TrendingUp],['challenges','Challenges',Trophy]];
  return <div className="app-shell">
    <aside className={mobileNav?'sidebar open':'sidebar'}>
      <a className="brand" href="#" onClick={e=>{e.preventDefault();setSection('overview')}}><span className="brand-mark">C</span><span>CAMPUS<span className="brand-light">FIT</span></span></a>
      <div className="side-label">YOUR SPACE</div>
      <nav>{nav.map(([id,label,Icon])=><button key={id} className={section===id?'nav-item active':'nav-item'} onClick={()=>{setSection(id);setMobileNav(false)}}><Icon size={18}/>{label}{section===id&&<span className="nav-active-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="side-label">WEEKLY TARGET</div><div className="target-card"><div className="target-icon"><Target size={17}/></div><strong>{Math.min(completedThisWeek,6)} / 6</strong><span>sessions completed</span><div className="progress-track"><i style={{width:(Math.min(completedThisWeek,6)/6*100)+'%'}}/></div></div><button className="nav-item logout" onClick={signOut}><LogOut size={18}/>Sign out</button></div>
    </aside>
    {mobileNav&&<button className="mobile-scrim" onClick={()=>setMobileNav(false)} aria-label="Close menu"/>}
    <main className="main-area">
      <header className="topbar"><button className="icon-button mobile-menu" onClick={()=>setMobileNav(true)}><Menu size={20}/></button><div className="breadcrumb">CAMPUS FIT <ChevronRight size={14}/> <span>{section.toUpperCase()}</span></div><div className="top-actions"><span className="today-chip"><CalendarDays size={14}/>{new Date().toLocaleDateString('en-US',{day:'2-digit',month:'short',year:'numeric'})}</span><div className="avatar">{greeting.slice(0,1).toUpperCase()}</div></div></header>
      <div className="page-content">
        {section==='overview'&&<><div className="welcome-row"><div><span className="eyebrow">YOUR FITNESS SPACE / 001</span><h1>LET’S GET<br/><em>STRONGER,</em> {greeting.toUpperCase()}.</h1><p className="muted">Small steps. Strong habits. A healthier you.</p></div><div className="welcome-stamp"><Zap size={20}/><span>SHOW UP<br/>FOR YOURSELF</span></div></div>
          <div className="stat-grid"><Stat icon={Flame} label="WORKOUTS LOGGED" value={workouts.filter(x=>x.completed).length} suffix="sessions"/><Stat icon={Target} label="WEEKLY GOAL" value={Math.min(completedThisWeek,6)} suffix="/ 6 sessions"/><Stat icon={GlassWater} label="WATER TODAY" value={water} suffix="/ 8 glasses"/><Stat icon={Salad} label="MEALS TODAY" value={meals.length} suffix="logged"/></div>
          <div className="content-grid"><section className="panel today-panel"><div className="panel-head"><div><span className="eyebrow">YOUR PLAN / TODAY</span><h2>{todayPlan?todayPlan.focus:'REST & RESET'}</h2></div><span className="tag">{todayPlan?todayPlan.time:'SUNDAY'}</span></div>{todayPlan?<><p className="muted">{todayPlan.title}</p><div className="exercise-list">{todayPlan.exercises.map(([n,d],i)=><div className="exercise-row" key={n}><span className="exercise-number">0{i+1}</span><strong>{n}</strong><span>{d}</span></div>)}</div><button className={todayDone?'secondary-button full':'primary-button full'} disabled={todayDone||saving} onClick={()=>completeWorkout(todayPlan.day)}>{todayDone?'WORKOUT COMPLETED ✓':saving?'SAVING…':'MARK WORKOUT COMPLETE'} <ArrowUpRight size={16}/></button></>:<div className="rest-card"><Sparkles size={24}/><h3>Recovery is part of progress.</h3><p>Take a walk, stretch gently, hydrate and get ready for the week.</p></div>}</section>
          <section className="panel water-panel"><div className="panel-head"><div><span className="eyebrow">DAILY HYDRATION</span><h2>WATER CHECK</h2></div><GlassWater size={22}/></div><div className="water-count"><strong>{water}</strong><span>/ 8 glasses</span></div><div className="water-cups">{Array.from({length:8},(_,i)=><button key={i} className={i<water?'cup filled':'cup'} onClick={()=>changeWater(i<water?i: i+1)} aria-label={'Set water to '+(i+1)+' glasses'}><GlassWater size={20}/></button>)}</div><div className="water-controls"><button className="round-button" onClick={()=>changeWater(water-1)} disabled={water===0}>−</button><span>Tap to track</span><button className="round-button" onClick={()=>changeWater(water+1)} disabled={water===40}>+</button></div><p className="micro-note">Your daily target is 8 glasses. Adjust to your needs.</p></section></div>
          <section className="panel week-panel"><div className="panel-head"><div><span className="eyebrow">MONDAY — SATURDAY</span><h2>YOUR TRAINING WEEK</h2></div><button className="inline-link" onClick={()=>setSection('workouts')}>VIEW PLAN <ArrowUpRight size={15}/></button></div><div className="week-strip">{plan.map((p,i)=>{const done=workouts.some(w=>w.workout_date===dateKey&&w.day_name===p.day&&w.completed);return <button className={done?'week-day done':p.day===todayName?'week-day current':'week-day'} key={p.day} onClick={()=>setSection('workouts')}><span>0{i+1}</span><strong>{p.day.slice(0,3).toUpperCase()}</strong><small>{done?'DONE':p.focus}</small><i>{done?<Check size={14}/>:p.day===todayName?'TODAY':'·'}</i></button>})}<div className="week-day rest-day"><span>07</span><strong>SUN</strong><small>REST DAY</small><i>✳</i></div></div></section>
        </>}
        {section==='workouts'&&<><PageIntro label="TRAINING PROGRAM / 002" title="THE WORKOUT<br/>BLUEPRINT." desc="Six focused training days. One day to recover. Move at your pace and build consistency."/><div className="workout-cards">{plan.map((p,i)=>{const done=workouts.some(w=>w.workout_date===dateKey&&w.day_name===p.day&&w.completed);return <section className="panel workout-card" key={p.day}><div className="workout-card-top"><span className="eyebrow">DAY 0{i+1} / {p.day.toUpperCase()}</span><span className="tag">{p.time}</span></div><h2>{p.focus}</h2><p className="muted">{p.title}</p><div className="exercise-list">{p.exercises.map(([n,d],j)=><div className="exercise-row" key={n}><span className="exercise-number">0{j+1}</span><strong>{n}</strong><span>{d}</span></div>)}</div><button className={done?'secondary-button full':'primary-button full'} onClick={()=>completeWorkout(p.day)} disabled={done||saving}>{done?'COMPLETED ✓':'LOG THIS WORKOUT'} <ArrowUpRight size={16}/></button></section>})}</div><div className="rest-banner"><Sparkles size={20}/><div><strong>SUNDAY — ACTIVE RECOVERY</strong><p>Rest, mobility, gentle walking and quality sleep.</p></div></div></>}
        {section==='nutrition'&&<><PageIntro label="FUEL YOUR BODY / 003" title="EAT WELL.<br/>FEEL GOOD." desc="Simple, student-friendly food habits. No extreme diets. Focus on balanced meals and consistency."/><div className="nutrition-grid"><InfoCard icon={Salad} title="BUILD A BALANCED PLATE" text="Aim for vegetables or fruit, a protein source, whole grains or other carbohydrates, and healthy fats."/><InfoCard icon={Dumbbell} title="PROTEIN WITH MEALS" text="Include foods like eggs, beans, lentils, milk, yogurt, fish, chicken or tofu to support recovery."/><InfoCard icon={GlassWater} title="HYDRATE REGULARLY" text="Keep water nearby through classes and training. Increase fluids when you sweat more."/><InfoCard icon={Clock3} title="PLAN AROUND CLASSES" text="Prepare simple snacks and meals ahead of busy campus days. Avoid skipping meals to compensate."/><InfoCard icon={Sparkles} title="RECOVERY MATTERS" text="Eat enough, sleep consistently and allow rest days. Sustainable habits beat quick fixes."/><InfoCard icon={ShieldCheck} title="YOUR NEEDS ARE UNIQUE" text="Adjust portions to your hunger, activity and health needs. Seek a qualified professional for personal nutrition advice."/></div><section className="panel meal-panel"><div className="panel-head"><div><span className="eyebrow">DAILY FOOD JOURNAL</span><h2>LOG A MEAL</h2></div><Salad size={22}/></div><form className="meal-form" onSubmit={addMeal}><select value={mealType} onChange={e=>setMealType(e.target.value)}><option value="breakfast">Breakfast</option><option value="lunch">Lunch</option><option value="dinner">Dinner</option><option value="snack">Snack</option></select><input value={mealText} onChange={e=>setMealText(e.target.value)} placeholder="What did you eat?" required/><button className="primary-button" type="submit"><Plus size={16}/> ADD MEAL</button></form><div className="meal-list">{meals.map(m=><div className="meal-item" key={m.id}><span className="meal-type">{m.meal_type}</span><strong>{m.description}</strong><small>{new Date(m.eaten_at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</small></div>)}{!meals.length&&<p className="muted empty-copy">No meals logged today yet.</p>}</div></section></>}
        {section==='progress'&&<><PageIntro label="YOUR JOURNEY / 004" title="PROGRESS<br/>IN MOTION." desc="Your activity history and body metrics, saved privately to your account."/><div className="stat-grid"><Stat icon={Dumbbell} label="TOTAL SESSIONS" value={workouts.filter(x=>x.completed).length} suffix="logged"/><Stat icon={Flame} label="THIS WEEK" value={Math.min(completedThisWeek,6)} suffix="/ 6 goal"/></div><section className="panel metric-panel"><div className="panel-head"><div><span className="eyebrow">BODY METRICS</span><h2>LOG YOUR WEIGHT</h2></div><Weight size={22}/></div><form className="meal-form" onSubmit={addWeight}><input type="number" min="1" max="500" step="0.1" value={weight} onChange={e=>setWeight(e.target.value)} placeholder="Weight in kg" required/><input value={metricNote} onChange={e=>setMetricNote(e.target.value)} placeholder="Optional note"/><button className="primary-button">SAVE ENTRY</button></form><p className="micro-note">Track trends over time; daily weight naturally fluctuates.</p></section><section className="panel history-panel"><div className="panel-head"><div><span className="eyebrow">RECENT ACTIVITY</span><h2>WORKOUT HISTORY</h2></div><Activity size={22}/></div>{workouts.length?workouts.map(w=><div className="history-row" key={w.id}><div className="history-icon"><Check size={17}/></div><div><strong>{w.workout_name}</strong><small>{w.day_name} · {new Date(w.workout_date+'T12:00:00').toLocaleDateString()}</small></div><span className="tag">COMPLETED</span></div>):<p className="muted empty-copy">Your logged workouts will appear here.</p>}</section></>}
        {section==='challenges'&&<><PageIntro label="COMMUNITY GOALS / 005" title="MAKE IT<br/>A HABIT." desc="Small challenges to help you stay consistent, one day at a time."/><div className="challenge-feature"><div><span className="eyebrow">CAMPUS FIT CHALLENGE</span><h2>CONSISTENCY<br/>OVER INTENSITY.</h2><p>Show up, take small steps and celebrate progress. Start with the 7-day consistency challenge.</p></div><div className="challenge-symbol"><Trophy size={56}/><span>07<br/>DAYS</span></div></div><div className="challenge-list">{challenges.map(c=>{const joined=c.challenge_progress?.some(p=>p.user_id===user.id);return <section className="panel challenge-card" key={c.id}><div className="challenge-icon"><Trophy size={22}/></div><div className="challenge-copy"><span className="eyebrow">{c.target_days} DAY CHALLENGE</span><h3>{c.title}</h3><p className="muted">{c.description}</p></div><button className={joined?'secondary-button':'primary-button'} disabled={joined} onClick={()=>joinChallenge(c)}>{joined?'JOINED':'JOIN CHALLENGE'} {!joined&&<ArrowUpRight size={15}/>}</button></section>})}{!challenges.length&&<p className="muted">New challenges are coming soon.</p>}</div></>}
      </div>
      <footer className="footer"><span>CAMPUS FIT © 2026</span><span>TRAIN SMART · REST WELL · STAY CONSISTENT</span><span>BUILT FOR YOUR JOURNEY <span className="lime">✳</span></span></footer>
    </main>
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}

function Stat({icon:Icon,label,value,suffix}){return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={17}/></div><div className="stat-value">{value}<small>{suffix}</small></div></div>}
function PageIntro({label,title,desc}){return <div className="page-intro"><span className="eyebrow">{label}</span><h1 dangerouslySetInnerHTML={{__html:title}}/><p className="muted">{desc}</p></div>}
function InfoCard({icon:Icon,title,text}){return <div className="panel info-card"><div className="info-icon"><Icon size={20}/></div><h3>{title}</h3><p>{text}</p></div>}
export default App;
