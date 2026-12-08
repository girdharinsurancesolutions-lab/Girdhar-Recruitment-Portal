import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, Bell, Bot, BriefcaseBusiness, CheckCircle2, ChevronDown, CircleHelp, ClipboardCheck, FileCheck2, Home, Menu, MessageCircle, PhoneCall, Plus, Search, Settings, ShieldCheck, Users, X, TrendingUp, Clock3, Filter, Send, Sparkles } from 'lucide-react';
import './styles.css';
import { AuthProvider, useAuth } from './auth/AuthContext';
import LoginPage from './auth/LoginPage';
import { supabase } from './lib/supabase';

const initialLeads = [
  { id: 'TA-1001', name: 'Rahul Sharma', phone: '+91 98XXXXXX21', source: 'Facebook', city: 'Fazilka', status: 'New', date: 'Today' },
  { id: 'TA-1002', name: 'Simran Kaur', phone: '+91 97XXXXXX42', source: 'Instagram', city: 'Abohar', status: 'Contacted', date: 'Today' },
  { id: 'TA-1003', name: 'Amanpreet Singh', phone: '+91 99XXXXXX18', source: 'WhatsApp', city: 'Jalalabad', status: 'Documents Pending', date: 'Yesterday' },
  { id: 'TA-1004', name: 'Neha Verma', phone: '+91 96XXXXXX53', source: 'Referral', city: 'Fazilka', status: 'Qualified', date: 'Yesterday' },
  { id: 'TA-1005', name: 'Gurpreet Singh', phone: '+91 95XXXXXX76', source: 'Facebook', city: 'Sri Muktsar Sahib', status: 'Onboarding', date: 'Dec 5' },
];

const nav = [
  { label: 'Overview', icon: Home },
  { label: 'Recruitment Leads', icon: Users },
  { label: 'AI Agents', icon: Bot },
  { label: 'Document Verification', icon: FileCheck2 },
  { label: 'Onboarding', icon: ClipboardCheck },
  { label: 'Campaigns', icon: MessageCircle },
];

function AppShell() {
  const { user, loading, configured, signOut } = useAuth();
  if (loading) return <div className="auth-loading">Loading secure workspace…</div>;
  if (configured && !user) return <LoginPage />;
  return <App />;
}

function App() {
  const { signOut, configured, user } = useAuth();
  const [active, setActive] = useState('Overview');
  const [leads, setLeads] = useState(configured ? [] : initialLeads);
  const [leadsLoading, setLeadsLoading] = useState(configured);
  const [dataError, setDataError] = useState('');
  useEffect(() => {
    if (!configured || !user) return;
    let alive = true;
    (async () => {
      setLeadsLoading(true);
      const { data, error } = await supabase.from('recruitment_leads').select('id,lead_code,full_name,phone,source,city,status,created_at').order('created_at', { ascending: false });
      if (!alive) return;
      if (error) setDataError(error.message);
      else setLeads((data || []).map(row => ({ id: `TA-${row.lead_code}`, dbId: row.id, name: row.full_name, phone: row.phone, source: row.source, city: row.city || 'Not set', status: ({new:'New',contacted:'Contacted',qualified:'Qualified',documents_pending:'Documents Pending',verified:'Verified',onboarding:'Onboarding',appointed:'Appointed',rejected:'Rejected'})[row.status] || row.status, date: new Date(row.created_at).toLocaleDateString('en-IN') })));
      setLeadsLoading(false);
    })();
    return () => { alive = false; };
  }, [configured, user]);
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const filtered = useMemo(() => leads.filter(l => [l.name,l.phone,l.city,l.id,l.source].join(' ').toLowerCase().includes(query.toLowerCase())), [leads, query]);
  const addLead = async (e) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    if (configured) {
      const { data, error } = await supabase.from('recruitment_leads').insert({ full_name: newName.trim(), phone: newPhone.trim(), source: 'Manual', city: null, status: 'new' }).select('id,lead_code,full_name,phone,source,city,status,created_at').single();
      if (error) { setDataError(error.message); return; }
      const row = data;
      setLeads(current => [{ id: `TA-${row.lead_code}`, dbId: row.id, name: row.full_name, phone: row.phone, source: row.source, city: row.city || 'Not set', status: 'New', date: 'Just now' }, ...current]);
    } else {
      setLeads(current => [{ id: 'TA-' + (1000 + current.length + 1), name: newName.trim(), phone: newPhone.trim(), source: 'Manual', city: 'Not set', status: 'New', date: 'Just now' }, ...current]);
    }
    setNewName(''); setNewPhone(''); setShowAdd(false); setActive('Recruitment Leads');
  };
  const stats = [
    { label: 'Total Leads', value: leads.length.toString().padStart(2,'0'), change: 'All recruitment sources', icon: Users, tone: 'blue' },
    { label: 'Contacted', value: leads.filter(x=>x.status==='Contacted').length.toString().padStart(2,'0'), change: 'Follow-up in progress', icon: PhoneCall, tone: 'violet' },
    { label: 'Qualified', value: leads.filter(x=>x.status==='Qualified').length.toString().padStart(2,'0'), change: 'Ready for next step', icon: ShieldCheck, tone: 'green' },
    { label: 'Pending Documents', value: leads.filter(x=>x.status==='Documents Pending').length.toString().padStart(2,'0'), change: 'Verification required', icon: FileCheck2, tone: 'amber' },
  ];
  return <div className="app-shell">
    <aside className={'sidebar '+(mobileNav?'sidebar-open':'')}>
      <div className="brand"><div className="brand-mark">G</div><div><b>GIRDHAR</b><span>RECRUITMENT PORTAL</span></div><button className="close-nav" onClick={()=>setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.label} className={'nav-item '+(active===item.label?'selected':'')} onClick={()=>{setActive(item.label);setMobileNav(false)}}><item.icon size={18}/><span>{item.label}</span>{item.label==='Recruitment Leads'&&<small>{leads.length}</small>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need help?</b><p>Recruitment operations support</p><a href="mailto:girdharinsurancesolutions@gmail.com">Contact support ↗</a></div><button className="nav-item"><Settings size={18}/><span>Settings</span></button><div className="user-profile"><div className="avatar">AK</div><div><b>Portal Admin</b><span>Girdhar Insurance Solutions</span></div><ChevronDown size={16}/></div></div>
    </aside>
    {mobileNav&&<div className="scrim" onClick={()=>setMobileNav(false)}/>}
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileNav(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>{active}</b></div><div className="top-actions"><span className="today-pill"><span className="live-dot"/> Recruitment workspace</span><button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i/></button><button className="signout-btn" onClick={()=>signOut()}>Sign out</button><div className="top-avatar">AK</div></div></header>
      <div className="content">{!configured&&<div className="setup-banner"><b>Backend setup pending</b><span>Connect Supabase using the guide in docs/SUPABASE_SETUP.md. Demo workspace only — changes are not saved yet.</span></div>}{configured&&dataError&&<div className="setup-banner"><b>Database notice</b><span>{dataError}</span></div>}
        <div className="page-heading"><div><div className="eyebrow">TATA AIA LIFE INSURANCE · RECRUITMENT OPERATIONS</div><h1>{active==='Overview'?'Recruitment Overview':active}</h1><p>Manage recruitment leads, AI assistance and advisor onboarding from one place.</p></div><button className="primary-btn" onClick={()=>setShowAdd(true)}><Plus size={17}/> Add New Lead</button></div>
        {active==='Overview'||active==='Recruitment Leads'? <>
          <section className="stats-grid">{stats.map(s=><div className="stat-card" key={s.label}><div className="stat-top"><span>{s.label}</span><div className={'stat-icon '+s.tone}><s.icon size={19}/></div></div><div className="stat-value">{s.value}</div><div className="stat-foot"><span>{s.change}</span></div></div>)}</section>
          <section className="middle-grid"><div className="panel pipeline-panel"><div className="panel-head"><div><h2>Recruitment pipeline</h2><p>Lead movement at a glance</p></div><span className="period-tag">Current snapshot</span></div><div className="pipeline">{[{name:'New',n:leads.filter(x=>x.status==='New').length,c:'p-blue'},{name:'Contacted',n:leads.filter(x=>x.status==='Contacted').length,c:'p-purple'},{name:'Qualified',n:leads.filter(x=>x.status==='Qualified').length,c:'p-green'},{name:'Onboarding',n:leads.filter(x=>x.status==='Onboarding').length,c:'p-orange'}].map(p=><div className="pipeline-row" key={p.name}><div className="pipeline-label"><span className={'pipeline-dot '+p.c}/>{p.name}</div><div className="pipeline-track"><div className={'pipeline-fill '+p.c} style={{width:Math.max(8,(p.n/Math.max(1,leads.length))*100)+'%'}}/></div><b>{p.n}</b></div>)}</div></div>
          <div className="panel agents-panel"><div className="panel-head"><div><h2>AI Agent team</h2><p>Automation readiness</p></div><span className="status-badge status-planned">Setup phase</span></div><div className="agent-row"><div className="agent-avatar riya"><Bot size={19}/></div><div className="agent-info"><b>Riya · Recruitment Caller</b><span>Lead calling & follow-ups</span></div><span className="agent-state">Planned</span></div><div className="agent-row"><div className="agent-avatar docs"><FileCheck2 size={19}/></div><div className="agent-info"><b>Document Verification</b><span>Document checklist & review</span></div><span className="agent-state">Planned</span></div><div className="agent-row"><div className="agent-avatar process"><ClipboardCheck size={19}/></div><div className="agent-info"><b>Recruitment Processing</b><span>Final onboarding coordination</span></div><span className="agent-state">Planned</span></div></div></section>
          <section className="panel leads-panel"><div className="panel-head leads-head"><div><h2>Recent recruitment leads</h2><p>Latest candidates captured in this workspace</p></div><button className="text-btn" onClick={()=>setActive('Recruitment Leads')}>View all leads ↗</button></div><div className="table-tools"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, phone, city or ID..."/></div><button className="filter-btn"><Filter size={15}/> Filter</button></div>{leadsLoading?<div className="empty-state">Loading saved leads…</div>:<LeadTable leads={filtered}/>}</section>
        </>:<section className="panel placeholder-panel"><div className="placeholder-icon"><Sparkles size={25}/></div><h2>{active} workspace</h2><p>This module is included in the portal plan. Its live integration will be configured in the next build phase.</p><div className="module-note"><CheckCircle2 size={17}/> Dashboard foundation created <span>·</span> Integrations pending</div><button className="primary-btn" onClick={()=>setActive('Overview')}>Back to Overview</button></section>}
        <footer>© 2026 Girdhar Insurance Solutions <span>·</span> Internal recruitment workspace <span className="footer-right">Build 0.1.0 · Preview</span></footer>
      </div>
    </main>
    {showAdd&&<div className="modal-backdrop" onClick={()=>setShowAdd(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><h2>Add recruitment lead</h2><p>Enter the candidate's basic details.</p></div><button className="icon-btn" onClick={()=>setShowAdd(false)}><X size={18}/></button></div><form onSubmit={addLead}><label>Candidate name<input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="e.g. Harpreet Singh" required/></label><label>Mobile number<input value={newPhone} onChange={e=>setNewPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" required/></label><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowAdd(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Save lead</button></div></form></div></div>}
  </div>;
}
function LeadTable({leads}) {
 return <div className="table-wrap"><table><thead><tr><th>LEAD ID</th><th>CANDIDATE</th><th>SOURCE</th><th>LOCATION</th><th>STATUS</th><th>ADDED</th></tr></thead><tbody>{leads.length?leads.map(l=><tr key={l.id}><td className="lead-id">{l.id}</td><td><b>{l.name}</b><small>{l.phone}</small></td><td>{l.source}</td><td>{l.city}</td><td><span className={'lead-status '+l.status.toLowerCase().replaceAll(' ','-')}>{l.status}</span></td><td>{l.date}</td></tr>):<tr><td colSpan="6" className="empty-state">No matching leads found.</td></tr>}</tbody></table></div>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><AuthProvider><AppShell/></AuthProvider></React.StrictMode>);