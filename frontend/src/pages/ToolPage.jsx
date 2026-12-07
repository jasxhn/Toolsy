import { lazy, Suspense, useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";
import { tools } from "../data/tools.js";
import { trackTool } from "../utils/storage.js";
import { useApp } from "../context/AppContext.jsx";
import Icon from "../components/Icon.jsx";
const CalculatorTools=lazy(()=>import("../tools/Calculators.jsx"));
const ConverterTools=lazy(()=>import("../tools/Converters.jsx"));
const TextTools=lazy(()=>import("../tools/TextTools.jsx"));
const DeveloperTools=lazy(()=>import("../tools/DeveloperTools.jsx"));
const DataTools=lazy(()=>import("../tools/DataTools.jsx"));
const ElectricalTools=lazy(()=>import("../tools/ElectricalTools.jsx"));

const implementations={
  "standard-calculator":CalculatorTools,"percentage-calculator":CalculatorTools,"gst-calculator":CalculatorTools,"age-calculator":CalculatorTools,"emi-calculator":CalculatorTools,
  "length-converter":ConverterTools,"weight-converter":ConverterTools,"temperature-converter":ConverterTools,"currency-converter":ConverterTools,
  "word-character-counter":TextTools,"case-converter":TextTools,
  "json-formatter":DeveloperTools,"base64-encoder-decoder":DeveloperTools,"url-encoder-decoder":DeveloperTools,"password-generator":DeveloperTools,"number-system-converter":DeveloperTools,
  "simple-chart-maker":DataTools,"csv-viewer":DataTools,"qr-code-generator":DataTools,"random-facts-generator":DataTools,
  "electricity-bill-calculator":ElectricalTools,"energy-consumption-calculator":ElectricalTools,"electrical-power-converter":ElectricalTools,"voltage-converter":ElectricalTools,"current-converter":ElectricalTools,"ohms-law-calculator":ElectricalTools,"electrical-energy-cost-estimator":ElectricalTools,"three-phase-power-calculator":ElectricalTools,"energy-savings-calculator":ElectricalTools,"iot-data-usage-calculator":ElectricalTools,
};

export default function ToolPage(){
  const {toolId}=useParams();
  const tool=tools.find((item)=>item.id===toolId);
  const {favourites,toggleFavourite}=useApp();
  useEffect(()=>{if(tool)trackTool(tool.id);},[tool]);
  const Component=implementations[toolId];
  if(!tool||!Component)return <Navigate to="/tools" replace/>;
  return <div className="page tool-page">
    <Link to="/tools" className="back-link"><ArrowLeft size={16}/> All tools</Link>
    <div className="tool-page-heading"><div className="tool-title-icon"><Icon name={tool.icon} size={27}/></div><div><span className="eyebrow">{tool.category.toUpperCase()}</span><h1>{tool.name}</h1><p>{tool.description}</p></div><button className={`tool-page-favourite ${favourites.includes(tool.id)?"is-favourite":""}`} onClick={()=>toggleFavourite(tool.id)} aria-label={favourites.includes(tool.id)?"Remove from favourites":"Add to favourites"}><Heart fill={favourites.includes(tool.id)?"currentColor":"none"} size={20}/></button></div>
    <div className="tool-workspace"><Suspense fallback={<div className="empty-state">Loading your tool…</div>}><Component toolId={tool.id}/></Suspense></div>
    <div className="tool-footer-note"><span>TOOLSY TIP</span><p>Your input stays right here in your browser. No account needed to use this tool.</p></div>
    <div className="related-tools"><span className="eyebrow">KEEP THE MOMENTUM</span><div>{tools.filter((item)=>item.category===tool.category&&item.id!==tool.id).slice(0,3).map((item)=><Link to={`/tools/${item.id}`} key={item.id}><Icon name={item.icon} size={17}/>{item.name}<ArrowLeft className="related-arrow" size={14}/></Link>)}</div></div>
  </div>;
}
