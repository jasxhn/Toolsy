import { useEffect, useState } from "react";
import { Field, NumberInput, OutputBox, ResetButton } from "./shared.jsx";

const fmt=(n,d=2)=>Number.isFinite(n)?Number(n.toFixed(d)).toLocaleString(undefined,{maximumFractionDigits:d}):"—";
const localDate=()=>{const date=new Date();date.setMinutes(date.getMinutes()-date.getTimezoneOffset());return date.toISOString().slice(0,10);};

export function StandardCalculator(){
  const [display,setDisplay]=useState("0"),[stored,setStored]=useState(null),[operator,setOperator]=useState(null),[fresh,setFresh]=useState(false);
  function digit(value){setDisplay((old)=>fresh||old==="0"?value:old+value);setFresh(false);}
  function dot(){if(fresh){setDisplay("0.");setFresh(false);}else if(!display.includes("."))setDisplay(display+".");}
  function calculate(a=stored,b=Number(display),op=operator){if(a===null||!op)return b;return op==="+"?a+b:op==="−"?a-b:op==="×"?a*b:op==="÷"?(b===0?NaN:a/b):b;}
  function choose(op){const value=Number(display);if(operator&&!fresh){const result=calculate(stored,value,operator);setDisplay(String(result));setStored(result);}else setStored(value);setOperator(op);setFresh(true);}
  function equals(){const result=calculate();setDisplay(Number.isFinite(result)?String(result):"Cannot divide by zero");setStored(null);setOperator(null);setFresh(true);}
  function clear(){setDisplay("0");setStored(null);setOperator(null);setFresh(false);}
  function backspace(){setDisplay(display.length<=1?"0":display.slice(0,-1));}
  const keys=[["AC","utility"],["⌫","utility"],["÷","operator"],["×","operator"],["7",""],["8",""],["9",""],["−","operator"],["4",""],["5",""],["6",""],["+","operator"],["1",""],["2",""],["3",""],["=","equal"],["0","zero"],[".",""]];
  const click=(key)=>key==="AC"?clear():key==="⌫"?backspace():key==="."?dot():key==="="?equals():["÷","×","−","+"].includes(key)?choose(key):digit(key);
  useEffect(()=>{
    function onKeyDown(event){
      if(/^\d$/.test(event.key)){digit(event.key);event.preventDefault();}
      else if(event.key==="."){dot();event.preventDefault();}
      else if(event.key==="Enter"||event.key==="="){equals();event.preventDefault();}
      else if(event.key==="Backspace"){backspace();event.preventDefault();}
      else if(event.key==="Escape"){clear();event.preventDefault();}
      else if(event.key==="+"){choose("+");event.preventDefault();}
      else if(event.key==="-"){choose("−");event.preventDefault();}
      else if(event.key==="*"){choose("×");event.preventDefault();}
      else if(event.key==="/"){choose("÷");event.preventDefault();}
    }
    window.addEventListener("keydown",onKeyDown);
    return ()=>window.removeEventListener("keydown",onKeyDown);
  },[display,fresh,operator,stored]);
  return <div className="tool-content calculator-content"><div className="calculator-display"><span>{stored!==null?`${fmt(stored)} ${operator}`:"READY"}</span><strong>{display}</strong></div><div className="calculator-keys">{keys.map(([key,style],i)=><button key={i} className={`calc-key ${style} ${key==="0"?"zero":""}`} onClick={()=>click(key)}>{key}</button>)}</div><p className="tool-note">Keyboard friendly: numbers, + − * /, Enter and Backspace.</p></div>;
}

export function PercentageCalculator(){
  const [mode,setMode]=useState("of"),[a,setA]=useState(""),[b,setB]=useState("");
  let result=null,caption="";
  if(a!==""&&b!==""){const x=Number(a),y=Number(b);if(mode==="of"){result=x*y/100;caption=`${x}% of ${y}`;}else if(y!==0){result=(x-y)/Math.abs(y)*100;caption=`Change from ${y} to ${x}`;}}
  return <div className="tool-content"><div className="segmented-control">{[["of","Percentage of"],["change","% change"]].map(([key,title])=><button className={mode===key?"selected":""} key={key} onClick={()=>setMode(key)}>{title}</button>)}</div><div className="tool-form-grid"><Field label={mode==="of"?"Percentage (%)":"New value"}><NumberInput value={a} onChange={(e)=>setA(e.target.value)} placeholder="e.g. 25"/></Field><Field label={mode==="of"?"Number":"Original value"}><NumberInput value={b} onChange={(e)=>setB(e.target.value)} placeholder="e.g. 200"/></Field></div>{result!==null&&Number.isFinite(result)?<OutputBox label={caption} value={`${fmt(result)}${mode==="change"?"%":""}`}><strong>{fmt(result)}{mode==="change"?"%":""}</strong></OutputBox>:<p className="tool-hint">Enter both values to see your calculation.</p>}<ResetButton onClick={()=>{setA("");setB("");}}/></div>;
}

export function DiscountCalculator(){
  const [price,setPrice]=useState(""),[discount,setDiscount]=useState("");
  const saving=Number(price)*Number(discount)/100,final=Number(price)-saving,valid=price!==""&&discount!==""&&Number(price)>=0&&Number(discount)>=0&&Number(discount)<=100;
  return <div className="tool-content"><div className="tool-form-grid"><Field label="Original price" hint="Enter the marked price"><NumberInput value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="e.g. 2,500"/></Field><Field label="Discount" hint="Between 0% and 100%"><NumberInput value={discount} onChange={(e)=>setDiscount(e.target.value)} min="0" max="100" placeholder="e.g. 20"/></Field></div>{valid?<div className="metric-results"><div className="metric-main"><span>YOU PAY</span><strong>₹{fmt(final)}</strong></div><div className="metric-secondary"><span>Discount amount</span><strong>₹{fmt(saving)}</strong></div><div className="metric-secondary"><span>You save</span><strong>{fmt(Number(discount))}%</strong></div></div>:<p className="tool-hint">Add a price and a discount to see the savings.</p>}<ResetButton onClick={()=>{setPrice("");setDiscount("");}}/></div>;
}

export function GSTCalculator(){
  const [amount,setAmount]=useState(""),[rate,setRate]=useState(18),[mode,setMode]=useState("exclusive");
  const entered=Number(amount),tax=mode==="exclusive"?entered*rate/100:entered*rate/(100+rate),total=mode==="exclusive"?entered+tax:entered,base=mode==="exclusive"?entered:entered-tax;
  return <div className="tool-content"><div className="segmented-control">{[["exclusive","Add GST"],["inclusive","GST included"]].map(([key,name])=><button className={mode===key?"selected":""} key={key} onClick={()=>setMode(key)}>{name}</button>)}</div><div className="tool-form-grid"><Field label={mode==="exclusive"?"Amount before GST":"Price including GST"}><NumberInput value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="Enter amount"/></Field><Field label="GST rate"><select className="control-input" value={rate} onChange={(e)=>setRate(Number(e.target.value))}>{[5,12,18,28].map((n)=><option key={n} value={n}>{n}%</option>)}</select></Field></div>{amount!==""&&Number.isFinite(total)&&<div className="metric-results"><div className="metric-main"><span>{mode==="exclusive"?"TOTAL INCLUDING GST":"PRICE INCLUDING GST"}</span><strong>₹{fmt(total)}</strong></div><div className="metric-secondary"><span>GST amount</span><strong>₹{fmt(tax)}</strong></div><div className="metric-secondary"><span>Amount before GST</span><strong>₹{fmt(base)}</strong></div></div>}<p className="tool-note">Calculation shown for the total GST rate. State/central tax split is not included.</p><ResetButton onClick={()=>setAmount("")}/></div>;
}

export function AgeCalculator(){
  const [date,setDate]=useState(""),[today,setToday]=useState(localDate);
  let age=null;
  if(date&&today&&new Date(date)<=new Date(today)){
    const birth=new Date(`${date}T00:00:00`),end=new Date(`${today}T00:00:00`);
    let years=end.getFullYear()-birth.getFullYear(),months=end.getMonth()-birth.getMonth(),days=end.getDate()-birth.getDate();
    if(days<0){months--;days+=new Date(end.getFullYear(),end.getMonth(),0).getDate();}
    if(months<0){years--;months+=12;}
    age={years,months,days};
  }
  return <div className="tool-content"><div className="tool-form-grid"><Field label="Date of birth"><input className="control-input" type="date" value={date} max={today} onChange={(e)=>setDate(e.target.value)}/></Field><Field label="Age on date"><input className="control-input" type="date" value={today} min={date||undefined} onChange={(e)=>setToday(e.target.value)}/></Field></div>{age?<div className="age-results">{[[age.years,"years"],[age.months,"months"],[age.days,"days"]].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>:<p className="tool-hint">Choose a date of birth to calculate your age.</p>}<ResetButton onClick={()=>{setDate("");setToday(localDate());}}/></div>;
}

export function EMICalculator(){
  const [amount,setAmount]=useState(""),[annual,setAnnual]=useState(""),[years,setYears]=useState("");
  const principal=Number(amount),rate=Number(annual)/1200,n=Number(years)*12;
  const emi=rate===0?principal/n:principal*rate*(1+rate)**n/((1+rate)**n-1);
  const valid=principal>0&&n>0&&annual!==""&&annual>=0&&Number.isFinite(emi);
  return <div className="tool-content"><div className="tool-form-grid three-fields"><Field label="Loan amount (₹)"><NumberInput value={amount} min="1" onChange={(e)=>setAmount(e.target.value)} placeholder="e.g. 500000"/></Field><Field label="Annual interest (%)"><NumberInput value={annual} min="0" onChange={(e)=>setAnnual(e.target.value)} placeholder="e.g. 8.5"/></Field><Field label="Duration (years)"><NumberInput value={years} min="0.1" onChange={(e)=>setYears(e.target.value)} placeholder="e.g. 5"/></Field></div>{valid&&<div className="metric-results"><div className="metric-main"><span>MONTHLY EMI</span><strong>₹{fmt(emi)}</strong></div><div className="metric-secondary"><span>Total interest</span><strong>₹{fmt(emi*n-principal)}</strong></div><div className="metric-secondary"><span>Total repayment</span><strong>₹{fmt(emi*n)}</strong></div></div>}<p className="tool-note">Estimate only. Actual loan terms and lender fees may vary.</p><ResetButton onClick={()=>{setAmount("");setAnnual("");setYears("");}}/></div>;
}

const calculatorTools={"standard-calculator":StandardCalculator,"percentage-calculator":PercentageCalculator,"discount-calculator":DiscountCalculator,"gst-calculator":GSTCalculator,"age-calculator":AgeCalculator,"emi-calculator":EMICalculator};
export default function CalculatorTools({toolId}){const Component=calculatorTools[toolId];return Component?<Component/>:null;}
