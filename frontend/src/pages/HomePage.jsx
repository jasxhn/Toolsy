import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Search, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, tools } from "../data/tools.js";
import { getRecent } from "../utils/storage.js";
import { useApp } from "../context/AppContext.jsx";
import ToolGrid from "../components/ToolGrid.jsx";
import Icon from "../components/Icon.jsx";

const categoryColors = ["gold","green","orange","mint","pale","electric","electric"];

export default function HomePage() {
  const { favourites, toggleFavourite } = useApp();
  const [query, setQuery] = useState("");
  const [catalog,setCatalog]=useState(tools);
  const [apiOnline,setApiOnline]=useState(false);
  const searchInput=useRef(null);
  useEffect(()=>{let alive=true;fetch("http://localhost:5000/api/tools").then((response)=>{if(!response.ok)throw new Error("API unavailable");return response.json();}).then((payload)=>{if(alive&&Array.isArray(payload.tools)&&payload.tools.length===30){setCatalog(payload.tools);setApiOnline(true);}}).catch(()=>{if(alive)setApiOnline(false);});return()=>{alive=false;};},[]);
  useEffect(()=>{const onKeyDown=(event)=>{if(event.key==="/"&&!event.target.matches("input, textarea, select, [contenteditable=true]")){event.preventDefault();searchInput.current?.focus();}};window.addEventListener("keydown",onKeyDown);return()=>window.removeEventListener("keydown",onKeyDown);},[]);
  const filtered = useMemo(() => catalog.filter((tool) => `${tool.name} ${tool.description} ${tool.category}`.toLowerCase().includes(query.toLowerCase())), [query,catalog]);
  const recent = getRecent().map((id) => tools.find((tool) => tool.id === id)).filter(Boolean);
  return <div className="page home-page">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/> YOUR EVERYDAY TOOLBOX</div>
        <h1>Small tools.<br/><em>Big</em> time-savers.</h1>
        <p>Thoughtful little helpers for the things you do every day. Free to use, easy to love, and always just a click away.</p>
        <div className="hero-actions"><a href="#all-tools" className="button button-dark">Explore all tools <ArrowRight size={17}/></a><span className="hero-note"><Sparkles size={16}/> No sign-up needed</span></div>
        <div className="hero-count"><strong>{catalog.length}</strong><span>useful tools<br/>and counting</span><span className="count-divider"/><strong>{categories.length.toString().padStart(2,"0")}</strong><span>thoughtful<br/>categories</span></div>
        <span className={`api-status ${apiOnline?"connected":""}`}><span/>{apiOnline?"Connected to local API":"Offline · browser tools ready"}</span>
      </div>
      <div className="hero-art">
        <div className="hero-sun"/><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-card hero-card-main"><div className="hero-card-label">YOUR TOOLBOX</div><div className="hero-card-icon"><Icon name="Calculator" size={25}/></div><strong>Make it simple.</strong><span>Less fuss, more flow.</span><div className="hero-card-bottom"><span>30 handy tools</span><ArrowUpRight size={18}/></div></div>
        <div className="floating-chip chip-one"><Icon name="Percent" size={17}/> Quick maths</div>
        <div className="floating-chip chip-two"><Icon name="CodeXml" size={17}/> Smart shortcuts</div>
        <div className="hero-scribble">✳</div>
      </div>
      <a href="#all-tools" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
    </section>

    {recent.length > 0 && <section className="section recent-section"><div className="section-heading"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Recently used</h2></div><Link to="/tools" className="text-link">See everything <ArrowRight size={16}/></Link></div><ToolGrid tools={recent.slice(0,4)} favourites={favourites} toggleFavourite={toggleFavourite}/></section>}

    <section className="section category-section" id="categories"><div className="section-heading"><div><span className="eyebrow">A TOOL FOR THAT</span><h2>Good things, <em>sorted.</em></h2></div><p>Whatever the task, there's a little helper here<br/>to make it feel a whole lot easier.</p></div>
      <div className="category-grid">{categories.map((category,index)=><Link to={`/tools?category=${encodeURIComponent(category)}`} className={`category-tile ${categoryColors[index]}`} key={category}><span className="category-number">0{index+1}</span><Icon name={["Calculator","Ruler","FileText","CodeXml","Table","Radio","Zap"][index]} size={23}/><strong>{category}</strong><span>{catalog.filter((tool)=>tool.category===category).length} handy tools</span><ArrowUpRight className="category-arrow" size={18}/></Link>)}</div>
    </section>

    <section className="section tools-section" id="all-tools">
      <div className="section-heading"><div><span className="eyebrow">THE WHOLE TOOLBOX</span><h2>Find your <em>flow.</em></h2></div><Link to="/tools" className="text-link">Browse all 30 <ArrowRight size={16}/></Link></div>
      <label className="search-box"><Search size={19}/><input ref={searchInput} value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="What can we help you with? Try “percentage” or “JSON”"/><kbd>/</kbd></label>
      {query ? <ToolGrid tools={filtered} favourites={favourites} toggleFavourite={toggleFavourite}/> : categories.map((category,index)=><div className="home-category" key={category}><div className="mini-section-title"><span>{String(index+1).padStart(2,"0")}</span><h3>{category}</h3><Link to={`/tools?category=${encodeURIComponent(category)}`}>View all <ArrowRight size={14}/></Link></div><ToolGrid tools={catalog.filter((tool)=>tool.category===category).slice(0,3)} favourites={favourites} toggleFavourite={toggleFavourite}/></div>)}
    </section>
    <section className="cta-band"><div><span className="eyebrow">A LITTLE LESS BUSY</span><h2>Make room for <em>what matters.</em></h2><p>Open a tool. Get it done. Get on with your day.</p></div><Link to="/tools" className="button button-light">Find your tool <ArrowRight size={17}/></Link></section>
  </div>;
}
