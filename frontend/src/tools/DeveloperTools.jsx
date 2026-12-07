import { useState } from "react";
import { CopyButton, Field, NumberInput, OutputBox, ResetButton } from "./shared.jsx";

export function JSONFormatter(){
  const [input,setInput]=useState('{\n  "hello": "world"\n}'),[output,setOutput]=useState(""),[error,setError]=useState("");
  function format(minify=false){
    try {const value=JSON.parse(input);setOutput(JSON.stringify(value,nullify(minify)));setError("");}
    catch(err){setError(err.message);setOutput("");}
  }
  function nullify(minify){return minify?undefined:2;}
  return <div className="tool-content"><Field label="JSON input"><textarea className="control-input text-area code-area" value={input} onChange={(e)=>{setInput(e.target.value);setError("");setOutput("");}} spellCheck="false"/></Field><div className="action-row"><button className="button button-dark" onClick={()=>format(false)}>Format JSON</button><button className="button button-outline" onClick={()=>format(true)}>Minify</button><ResetButton onClick={()=>{setInput("");setOutput("");setError("");}}/></div>{error&&<div className="form-error json-error" role="alert"><strong>Invalid JSON</strong><span>{error}</span></div>}{output&&<OutputBox label="Valid JSON" value={output}><pre className="result-pre code-result">{output}</pre></OutputBox>}</div>;
}

function utf8ToBase64(text){const bytes=new TextEncoder().encode(text);let binary="";bytes.forEach((byte)=>binary+=String.fromCharCode(byte));return btoa(binary);}
function base64ToUtf8(text){const binary=atob(text.replace(/\s/g,""));const bytes=Uint8Array.from(binary,(char)=>char.charCodeAt(0));return new TextDecoder("utf-8",{fatal:true}).decode(bytes);}
export function Base64EncoderDecoder(){
  const [input,setInput]=useState(""),[output,setOutput]=useState(""),[mode,setMode]=useState("encode"),[error,setError]=useState("");
  function run(){try{setOutput(mode==="encode"?utf8ToBase64(input):base64ToUtf8(input));setError("");}catch{setOutput("");setError(mode==="decode"?"This is not valid Base64-encoded UTF-8 text.":"Could not encode this text.");}}
  return <div className="tool-content"><div className="segmented-control">{[["encode","Encode"],["decode","Decode"]].map(([key,title])=><button key={key} className={mode===key?"selected":""} onClick={()=>{setMode(key);setOutput("");setError("");}}>{title}</button>)}</div><Field label={mode==="encode"?"Plain text":"Base64 input"}><textarea className="control-input text-area" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Enter text here..." spellCheck="false"/></Field><button className="button button-dark" onClick={run}>{mode==="encode"?"Encode to Base64":"Decode from Base64"}</button>{error&&<div className="form-error" role="alert">{error}</div>}{output&&<OutputBox value={output}><pre className="result-pre code-result">{output}</pre></OutputBox>}<ResetButton onClick={()=>{setInput("");setOutput("");setError("");}}/></div>;
}

export function URLEncoderDecoder(){
  const [input,setInput]=useState(""),[output,setOutput]=useState(""),[mode,setMode]=useState("encode"),[error,setError]=useState("");
  function run(){try{setOutput(mode==="encode"?encodeURIComponent(input):decodeURIComponent(input));setError("");}catch{setOutput("");setError("This text contains an invalid URL escape sequence.");}}
  return <div className="tool-content"><div className="segmented-control">{[["encode","Encode"],["decode","Decode"]].map(([key,title])=><button key={key} className={mode===key?"selected":""} onClick={()=>{setMode(key);setOutput("");setError("");}}>{title}</button>)}</div><Field label={mode==="encode"?"Text to encode":"URL component to decode"}><textarea className="control-input text-area" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Paste or type here..." spellCheck="false"/></Field><button className="button button-dark" onClick={run}>{mode==="encode"?"Encode component":"Decode component"}</button>{error&&<div className="form-error" role="alert">{error}</div>}{output&&<OutputBox value={output}><pre className="result-pre code-result">{output}</pre></OutputBox>}<ResetButton onClick={()=>{setInput("");setOutput("");setError("");}}/></div>;
}

function encodeEntities(text){return text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function decodeEntities(text){const textarea=document.createElement("textarea");textarea.innerHTML=text;return textarea.value;}
export function HTMLEntityConverter(){
  const [input,setInput]=useState(""),[mode,setMode]=useState("encode"),[output,setOutput]=useState("");
  function run(){setOutput(mode==="encode"?encodeEntities(input):decodeEntities(input));}
  return <div className="tool-content"><div className="segmented-control">{[["encode","Encode entities"],["decode","Decode entities"]].map(([key,title])=><button key={key} className={mode===key?"selected":""} onClick={()=>{setMode(key);setOutput("");}}>{title}</button>)}</div><Field label="Input text"><textarea className="control-input text-area" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Enter text or HTML entities..." spellCheck="false"/></Field><button className="button button-dark" onClick={run}>{mode==="encode"?"Encode special characters":"Decode entities"}</button>{output!==""&&<OutputBox value={output}><pre className="result-pre code-result">{output}</pre></OutputBox>}<ResetButton onClick={()=>{setInput("");setOutput("");}}/></div>;
}

export function PasswordGenerator(){
  const [length,setLength]=useState(16),[sets,setSets]=useState({upper:true,lower:true,numbers:true,symbols:false}),[password,setPassword]=useState(""),[error,setError]=useState("");
  const chars={upper:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",lower:"abcdefghijklmnopqrstuvwxyz",numbers:"0123456789",symbols:"!@#$%^&*()-_=+[]{};:,.?"};
  function generate(){
    const active=Object.entries(sets).filter(([,enabled])=>enabled).map(([key])=>chars[key]);
    if(!active.length){setError("Choose at least one character type.");return;}
    const pool=active.join("");
    const randomIndex=(limit)=>{
      const ceiling=Math.floor(4294967296/limit)*limit;
      const value=new Uint32Array(1);
      do{crypto.getRandomValues(value);}while(value[0]>=ceiling);
      return value[0]%limit;
    };
    const characters=active.map((set)=>set[randomIndex(set.length)]);
    while(characters.length<length)characters.push(pool[randomIndex(pool.length)]);
    for(let i=characters.length-1;i>0;i--){const j=randomIndex(i+1);[characters[i],characters[j]]=[characters[j],characters[i]];}
    setPassword(characters.join(""));setError("");
  }
  return <div className="tool-content"><Field label={`Password length · ${length}`}><input className="range-input" type="range" min="4" max="64" value={length} onChange={(e)=>setLength(Number(e.target.value))}/><div className="range-captions"><span>4</span><span>64</span></div></Field><div className="checkbox-grid">{Object.entries({upper:"Uppercase letters",lower:"Lowercase letters",numbers:"Numbers",symbols:"Symbols"}).map(([key,title])=><label key={key} className="check-option"><input type="checkbox" checked={sets[key]} onChange={(e)=>setSets({...sets,[key]:e.target.checked})}/><span className="custom-check">✓</span>{title}</label>)}</div>{error&&<div className="form-error">{error}</div>}<div className="action-row"><button className="button button-dark" onClick={generate}>Generate password <span>✳</span></button>{password&&<CopyButton value={password}/>}</div>{password&&<OutputBox label="Your new password" value={password}><code className="password-output">{password}</code></OutputBox>}<p className="tool-note">Password is generated in your browser and is not saved by this page.</p></div>;
}

function uuidV4(){
  if(crypto.randomUUID)return crypto.randomUUID();
  const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);bytes[6]=(bytes[6]&0x0f)|0x40;bytes[8]=(bytes[8]&0x3f)|0x80;
  return [...bytes].map((byte,index)=>`${[4,6,8,10].includes(index)?"-":""}${byte.toString(16).padStart(2,"0")}`).join("");
}
export function UUIDGenerator(){
  const [count,setCount]=useState(1),[ids,setIds]=useState([]);
  function generate(){setIds(Array.from({length:Math.max(1,Math.min(50,Number(count)||1))},uuidV4));}
  return <div className="tool-content"><Field label="Number of UUIDs (1–50)"><NumberInput value={count} min="1" max="50" onChange={(e)=>setCount(e.target.value)}/></Field><div className="action-row"><button className="button button-dark" onClick={generate}>Generate UUID v4</button>{ids.length>0&&<CopyButton value={ids.join("\n")} label="Copy all"/>}</div>{ids.length>0&&<div className="uuid-list">{ids.map((id)=><div key={id}><code>{id}</code><CopyButton value={id} label="Copy"/></div>)}</div>}</div>;
}

const bases=[["binary",2],["decimal",10],["octal",8],["hexadecimal",16]];
export function NumberSystemConverter(){
  const [input,setInput]=useState(""),[from,setFrom]=useState(10),[error,setError]=useState("");
  const parsed=input.trim()===""?NaN:parseInt(input.trim(),from);
  const digits=input.trim().replace(/^\+/,"");
  const valid=Number.isSafeInteger(parsed)&&({2:/^-?[01]+$/,8:/^-?[0-7]+$/,10:/^-?\d+$/,16:/^-?[0-9a-f]+$/i}[from]).test(digits);
  const outputs=valid?bases.map(([name,base])=>[name,parsed.toString(base).toUpperCase()]):[];
  return <div className="tool-content"><div className="tool-form-grid"><Field label="Value"><input className="control-input" value={input} onChange={(e)=>{setInput(e.target.value);setError("");}} placeholder="e.g. 101101"/></Field><Field label="Input base"><select className="control-input" value={from} onChange={(e)=>setFrom(Number(e.target.value))}>{bases.map(([name,base])=><option key={name} value={base}>{name[0].toUpperCase()+name.slice(1)} (base {base})</option>)}</select></Field></div>{input&&(!valid||error)?<div className="form-error">Enter a valid whole number in the selected base.</div>:valid&&<div className="number-results">{outputs.map(([name,value])=><div key={name}><span>{name}</span><code>{value}</code><CopyButton value={value}/></div>)}</div>}<p className="tool-note">Supports safe whole numbers, including negative values.</p><ResetButton onClick={()=>setInput("")}/></div>;
}

const developerTools={"json-formatter":JSONFormatter,"base64-encoder-decoder":Base64EncoderDecoder,"url-encoder-decoder":URLEncoderDecoder,"html-entity-converter":HTMLEntityConverter,"password-generator":PasswordGenerator,"uuid-generator":UUIDGenerator,"number-system-converter":NumberSystemConverter};
export default function DeveloperTools({toolId}){const Component=developerTools[toolId];return Component?<Component/>:null;}
