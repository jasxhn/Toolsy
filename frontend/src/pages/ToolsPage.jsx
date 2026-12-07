import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { categories, tools } from "../data/tools.js";
import { getPreferences, storageKeys, writeStorage } from "../utils/storage.js";
import { useApp } from "../context/AppContext.jsx";
import ToolGrid from "../components/ToolGrid.jsx";

export default function ToolsPage({ favouritesOnly=false }) {
  const [params,setParams] = useSearchParams();
  const { favourites,toggleFavourite } = useApp();
  const [query,setQuery] = useState("");
  const requestedCategory=params.get("category")||(favouritesOnly?"All tools":getPreferences().preferredCategory)||"All tools";
  const category=categories.includes(requestedCategory)?requestedCategory:"All tools";
  useEffect(()=>{if(!favouritesOnly)writeStorage(storageKeys.preferences,{...getPreferences(),preferredCategory:category});},[category,favouritesOnly]);
  const source=favouritesOnly?tools.filter((tool)=>favourites.includes(tool.id)):tools;
  const filtered=useMemo(()=>source.filter((tool)=>(category==="All tools"||tool.category===category)&&`${tool.name} ${tool.description}`.toLowerCase().includes(query.toLowerCase())),[source,category,query]);
  return <div className="page inner-page"><div className="page-intro"><span className="eyebrow">{favouritesOnly?"YOUR PERSONAL TOOLBOX":"THE WHOLE TOOLBOX"}</span><h1>{favouritesOnly?"Saved for":"Find your"} <em>{favouritesOnly?"later.":"flow."}</em></h1><p>{favouritesOnly?"Your favourite tools, all together.":"Thirty thoughtful tools for everyday work, play and everything in between."}</p></div>
    <div className="filter-toolbar"><label className="search-box compact-search"><Search size={18}/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search tools..."/></label><div className="category-filters"><button className={category==="All tools"?"filter-chip active": "filter-chip"} onClick={()=>setParams({category:"All tools"})}>All tools <span>30</span></button>{categories.map((item)=><button key={item} className={category===item?"filter-chip active":"filter-chip"} onClick={()=>setParams({category:item})}>{item}</button>)}</div></div>
    <div className="results-caption"><span>{filtered.length} {filtered.length===1?"tool":"tools"} {category!=="All tools"&&`in ${category}`}</span></div>
    <ToolGrid tools={filtered} favourites={favourites} toggleFavourite={toggleFavourite}/>
  </div>;
}
