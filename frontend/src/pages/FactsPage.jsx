import { useEffect, useState } from "react";
import { ArrowRight, Shuffle, Sparkles } from "lucide-react";
import { facts } from "../data/tools.js";

const groups=["All facts","Technology","Science","Space","Computers","General Knowledge"];
export default function FactsPage() {
  const [allFacts,setAllFacts]=useState(facts);
  const [category,setCategory]=useState("All facts");
  const [current,setCurrent]=useState(facts[0]);
  const [seen,setSeen]=useState([]);
  useEffect(()=>{let alive=true;fetch("http://localhost:5000/api/facts").then((response)=>{if(!response.ok)throw new Error("Facts unavailable");return response.json();}).then((payload)=>{if(alive&&Array.isArray(payload.facts)&&payload.facts.length>=50){setAllFacts(payload.facts);setCurrent(payload.facts[0]);}}).catch(()=>{});return()=>{alive=false;};},[]);
  function surprise() {
    const activeList=category==="All facts"?allFacts:allFacts.filter((fact)=>fact.category===category);
    const remaining=activeList.filter((fact)=>fact.id!==current.id);
    const next=remaining[Math.floor(Math.random()*remaining.length)]||activeList[0];
    setCurrent(next);setSeen((items)=>[next.id,...items.filter((id)=>id!==next.id)].slice(0,6));
  }
  function chooseCategory(value){setCategory(value);setCurrent(value==="All facts"?allFacts[0]:allFacts.find((fact)=>fact.category===value));setSeen([]);}
  return <div className="page facts-page"><div className="facts-top"><div className="page-intro"><span className="eyebrow">A MOMENT OF WONDER</span><h1>Well, <em>that's</em><br/>interesting.</h1><p>{allFacts.length} little facts to make your next coffee break more curious.</p></div><div className="facts-deco"><Sparkles size={58}/><span>✳</span></div></div>
    <div className="fact-filters">{groups.map((item)=><button className={category===item?"filter-chip active":"filter-chip"} key={item} onClick={()=>chooseCategory(item)}>{item}</button>)}</div>
    <article className="fact-card"><div className="fact-card-top"><span className="fact-label"><span/> {current.category.toUpperCase()}</span><span className="fact-number">{String(current.id).padStart(2,"0")} <i>/ {allFacts.length}</i></span></div><p>{current.text}</p><button className="button button-dark" onClick={surprise}>Surprise me <Shuffle size={16}/></button><span className="fact-sparkle">✳</span></article>
    {seen.length>0&&<div className="seen-facts"><span className="eyebrow">JUST DISCOVERED</span>{seen.map((id)=><button key={id} onClick={()=>setCurrent(allFacts.find((fact)=>fact.id===id))}>{allFacts.find((fact)=>fact.id===id)?.text}<ArrowRight size={15}/></button>)}</div>}
  </div>;
}
