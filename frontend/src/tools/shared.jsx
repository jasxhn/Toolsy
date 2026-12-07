import { useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";

export function CopyButton({ value, label="Copy result" }) {
  const [copied,setCopied]=useState(false),[failed,setFailed]=useState(false);
  async function copy(){
    try { await navigator.clipboard.writeText(String(value??"")); setCopied(true);setFailed(false);setTimeout(()=>setCopied(false),1500); }
    catch { setCopied(false);setFailed(true);setTimeout(()=>setFailed(false),2000); }
  }
  return <button type="button" className="button button-outline small-button" onClick={copy} disabled={!value} aria-live="polite">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied":failed?"Copy unavailable":label}</button>;
}

export function OutputBox({ children, value, label="Result" }) {
  return <div className="output-box"><span>{label}</span><div className="output-content">{children}</div>{value!==undefined&&<CopyButton value={value}/>}</div>;
}

export function ResetButton({ onClick }) {
  return <button type="button" className="reset-button" onClick={onClick}><RotateCcw size={14}/> Reset</button>;
}

export function Field({ label, children, hint }) {
  return <label className="tool-field"><span>{label}</span>{children}{hint&&<small>{hint}</small>}</label>;
}

export function NumberInput(props) {
  return <input className="control-input" type="number" step="any" {...props}/>;
}
