import { useEffect, useMemo, useState } from "react";
import { currencyRates } from "../data/tools.js";
import { Field, NumberInput, OutputBox, ResetButton } from "./shared.jsx";

const defs={
  length:{units:{mm:0.001,cm:0.01,m:1,km:1000,in:0.0254,ft:0.3048,yd:0.9144,mi:1609.344},names:{mm:"Millimetres",cm:"Centimetres",m:"Metres",km:"Kilometres",in:"Inches",ft:"Feet",yd:"Yards",mi:"Miles"}},
  weight:{units:{mg:0.000001,g:0.001,kg:1,t:1000,oz:0.028349523125,lb:0.45359237},names:{mg:"Milligrams",g:"Grams",kg:"Kilograms",t:"Tonnes",oz:"Ounces",lb:"Pounds"}},
  time:{units:{s:1,min:60,h:3600,d:86400,wk:604800,mo:2629800,yr:31557600},names:{s:"Seconds",min:"Minutes",h:"Hours",d:"Days",wk:"Weeks",mo:"Months (avg.)",yr:"Years (avg.)"}}
};

function UnitConverter({type}){
  const {units,names}=defs[type],keys=Object.keys(units);
  const [amount,setAmount]=useState(""),[from,setFrom]=useState(keys[0]),[to,setTo]=useState(keys[type==="length"?2: type==="weight"?2:1]);
  const result=amount===""?"":Number(amount)*units[from]/units[to];
  return <div className="tool-content"><div className="converter-row"><Field label="Amount"><NumberInput value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="Enter a value"/></Field><Field label="From"><select className="control-input" value={from} onChange={(e)=>setFrom(e.target.value)}>{keys.map((key)=><option key={key} value={key}>{names[key]}</option>)}</select></Field><span className="converter-arrow">→</span><Field label="To"><select className="control-input" value={to} onChange={(e)=>setTo(e.target.value)}>{keys.map((key)=><option key={key} value={key}>{names[key]}</option>)}</select></Field></div>{result!==""&&Number.isFinite(result)&&<OutputBox label={`${names[from]} → ${names[to]}`} value={Number(result.toPrecision(10))}><strong>{Number(result.toPrecision(10)).toLocaleString()}</strong><small>{names[to]}</small></OutputBox>}<ResetButton onClick={()=>setAmount("")}/></div>;
}
export const LengthConverter=()=> <UnitConverter type="length"/>;
export const WeightConverter=()=> <UnitConverter type="weight"/>;
export const TimeConverter=()=> <UnitConverter type="time"/>;

const temperatureToC={
  Celsius:(value)=>value,
  Fahrenheit:(value)=>(value-32)*5/9,
  Kelvin:(value)=>value-273.15
};
const temperatureFromC={
  Celsius:(value)=>value,
  Fahrenheit:(value)=>value*9/5+32,
  Kelvin:(value)=>value+273.15
};
export function TemperatureConverter(){
  const options=Object.keys(temperatureToC),[amount,setAmount]=useState(""),[from,setFrom]=useState("Celsius"),[to,setTo]=useState("Fahrenheit");
  const result=amount===""?"":temperatureFromC[to](temperatureToC[from](Number(amount)));
  return <div className="tool-content"><div className="converter-row"><Field label="Temperature"><NumberInput value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="Enter a value"/></Field><Field label="From"><select className="control-input" value={from} onChange={(e)=>setFrom(e.target.value)}>{options.map((unit)=><option key={unit}>{unit}</option>)}</select></Field><span className="converter-arrow">→</span><Field label="To"><select className="control-input" value={to} onChange={(e)=>setTo(e.target.value)}>{options.map((unit)=><option key={unit}>{unit}</option>)}</select></Field></div>{result!==""&&<OutputBox label={`${from} → ${to}`} value={`${Number(result.toFixed(4))} °${to==="Celsius"?"C":to==="Fahrenheit"?"F":"K"}`}><strong>{Number(result.toFixed(4))}°</strong><small>{to}</small></OutputBox>}<ResetButton onClick={()=>setAmount("")}/></div>;
}

export function DataStorageConverter(){
  const [mode,setMode]=useState("decimal"),[amount,setAmount]=useState(""),[from,setFrom]=useState("MB"),[to,setTo]=useState("GB");
  const base=mode==="decimal"?1000:1024;
  const units=useMemo(()=>({bit:1/8,B:1,KB:base,MB:base**2,GB:base**3,TB:base**4}),[base]);
  const names={bit:"Bits",B:"Bytes",KB:mode==="decimal"?"Kilobytes (kB)":"Kibibytes (KiB)",MB:mode==="decimal"?"Megabytes (MB)":"Mebibytes (MiB)",GB:mode==="decimal"?"Gigabytes (GB)":"Gibibytes (GiB)",TB:mode==="decimal"?"Terabytes (TB)":"Tebibytes (TiB)"};
  const result=amount===""?"":Number(amount)*units[from]/units[to];
  return <div className="tool-content"><div className="segmented-control">{[["decimal","Decimal (×1000)"],["binary","Binary (×1024)"]].map(([key,title])=><button key={key} className={mode===key?"selected":""} onClick={()=>setMode(key)}>{title}</button>)}</div><div className="converter-row"><Field label="Amount"><NumberInput value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="Enter a value"/></Field><Field label="From"><select className="control-input" value={from} onChange={(e)=>setFrom(e.target.value)}>{Object.keys(units).map((key)=><option key={key} value={key}>{names[key]}</option>)}</select></Field><span className="converter-arrow">→</span><Field label="To"><select className="control-input" value={to} onChange={(e)=>setTo(e.target.value)}>{Object.keys(units).map((key)=><option key={key} value={key}>{names[key]}</option>)}</select></Field></div>{result!==""&&Number.isFinite(result)&&<OutputBox label={`${names[from]} → ${names[to]}`} value={Number(result.toPrecision(10))}><strong>{Number(result.toPrecision(10)).toLocaleString()}</strong><small>{names[to]}</small></OutputBox>}<ResetButton onClick={()=>setAmount("")}/></div>;
}

export function CurrencyConverter(){
  const [rates,setRates]=useState(currencyRates);
  const currencies=Object.keys(rates),[amount,setAmount]=useState(""),[from,setFrom]=useState("INR"),[to,setTo]=useState("USD");
  useEffect(()=>{let alive=true;fetch("http://localhost:5000/api/currency-rates").then((response)=>{if(!response.ok)throw new Error("Rates unavailable");return response.json();}).then((payload)=>{if(alive&&payload.rates&&Object.keys(payload.rates).length===8)setRates(payload.rates);}).catch(()=>{});return()=>{alive=false;};},[]);
  const result=amount===""?"":Number(amount)/rates[from]*rates[to];
  return <div className="tool-content"><div className="currency-badge">LOCAL DEMO RATES <span>·</span> BASE INR</div><div className="converter-row"><Field label="Amount"><NumberInput value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="Enter an amount"/></Field><Field label="From"><select className="control-input" value={from} onChange={(e)=>setFrom(e.target.value)}>{currencies.map((code)=><option key={code}>{code}</option>)}</select></Field><span className="converter-arrow">→</span><Field label="To"><select className="control-input" value={to} onChange={(e)=>setTo(e.target.value)}>{currencies.map((code)=><option key={code}>{code}</option>)}</select></Field></div>{result!==""&&<OutputBox label={`${from} → ${to}`} value={`${result.toFixed(2)} ${to}`}><strong>{result.toFixed(2)} <small>{to}</small></strong></OutputBox>}<p className="tool-note warning-note">These locally maintained example rates are for demonstration only. They are not live market rates and should not be used for financial decisions.</p><ResetButton onClick={()=>setAmount("")}/></div>;
}

const converterTools={"length-converter":LengthConverter,"weight-converter":WeightConverter,"temperature-converter":TemperatureConverter,"data-storage-converter":DataStorageConverter,"time-converter":TimeConverter,"currency-converter":CurrencyConverter};
export default function ConverterTools({toolId}){const Component=converterTools[toolId];return Component?<Component/>:null;}
