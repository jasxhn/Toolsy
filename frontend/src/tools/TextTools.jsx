import { useMemo, useState } from "react";
import { CopyButton, Field, NumberInput, OutputBox, ResetButton } from "./shared.jsx";

export function WordCharacterCounter(){
  const [text,setText]=useState("");
  const stats=useMemo(()=>{
    const words=text.trim()?text.trim().split(/\s+/).length:0;
    const sentences=text.trim()?text.split(/[.!?]+/).filter((part)=>part.trim()).length:0;
    const paragraphs=text.trim()?text.split(/\n\s*\n/).filter((part)=>part.trim()).length:0;
    return [["Words",words],["Characters",text.length],["Without spaces",text.replace(/\s/g,"").length],["Sentences",sentences],["Paragraphs",paragraphs]];
  },[text]);
  return <div className="tool-content"><Field label="Your text"><textarea className="control-input text-area large-textarea" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Start typing or paste your text here..."/></Field><div className="counter-grid">{stats.map(([label,value])=><div key={label}><strong>{value.toLocaleString()}</strong><span>{label}</span></div>)}</div><ResetButton onClick={()=>setText("")}/></div>;
}

function titleCase(text){return text.toLowerCase().replace(/(^|[\s([{])([a-z])/g,(_match,prefix,char)=>prefix+char.toUpperCase());}
function sentenceCase(text){return text.toLowerCase().replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g,(match)=>match.toUpperCase());}
function toggleCase(text){return [...text].map((char)=>char===char.toUpperCase()?char.toLowerCase():char.toUpperCase()).join("");}
export function CaseConverter(){
  const [text,setText]=useState("");
  const options=[["UPPERCASE",text.toUpperCase()],["lowercase",text.toLowerCase()],["Title Case",titleCase(text)],["Sentence case",sentenceCase(text)],["tOGGLE cASE",toggleCase(text)]];
  return <div className="tool-content"><Field label="Text to convert"><textarea className="control-input text-area large-textarea" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Type or paste something to transform..."/></Field><div className="case-options">{options.map(([label,value])=><div className="case-option" key={label}><div><strong>{label}</strong><p>{value||"Your transformed text will appear here."}</p></div><CopyButton value={value} label="Copy"/></div>)}</div><ResetButton onClick={()=>setText("")}/></div>;
}

export function DuplicateLineRemover(){
  const [text,setText]=useState("");
  const lines=text.split(/\r?\n/),result=[...new Set(lines)];
  const removed=lines.length-result.length;
  return <div className="tool-content"><Field label="Paste lines to clean"><textarea className="control-input text-area large-textarea" value={text} onChange={(e)=>setText(e.target.value)} placeholder={"One item per line\nOne item per line\nAnother item"}/></Field><div className="inline-summary"><span>{lines.length} lines in</span><span className="summary-arrow">→</span><strong>{result.length} unique lines</strong><span className="removed-pill">{removed} removed</span></div><OutputBox label="Cleaned text" value={result.join("\n")}><pre className="result-pre">{result.join("\n")||"Your cleaned lines will appear here."}</pre></OutputBox><ResetButton onClick={()=>setText("")}/></div>;
}

export function TextComparer(){
  const [left,setLeft]=useState(""),[right,setRight]=useState("");
  const a=left.split(/\r?\n/),b=right.split(/\r?\n/);
  const same=left===right;
  const changed=useMemo(()=>new Set([...a.filter((line)=>!b.includes(line)),...b.filter((line)=>!a.includes(line))]),[left,right]);
  return <div className="tool-content"><div className="tool-form-grid compare-fields"><Field label="Original text"><textarea className="control-input text-area" value={left} onChange={(e)=>setLeft(e.target.value)} placeholder="Paste original text..."/></Field><Field label="New text"><textarea className="control-input text-area" value={right} onChange={(e)=>setRight(e.target.value)} placeholder="Paste updated text..."/></Field></div><div className={`compare-status ${same&&left?"match":""}`}>{same?(left?"Both texts match exactly.":"Enter text in both boxes to compare."): "Differences are highlighted below — rose for removed, green for added."}</div>{!same&&left+right&&<div className="diff-columns"><div><strong>Original</strong>{a.map((line,i)=><div className={changed.has(line)?"diff-removed":"diff-line"} key={i}>{line||" "}</div>)}</div><div><strong>Updated</strong>{b.map((line,i)=><div className={changed.has(line)?"diff-added":"diff-line"} key={i}>{line||" "}</div>)}</div></div>}<div className="compare-actions"><ResetButton onClick={()=>{setLeft("");setRight("");}}/></div></div>;
}

const loremText="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";
export function LoremIpsumGenerator(){
  const [kind,setKind]=useState("paragraphs"),[count,setCount]=useState("3"),[generated,setGenerated]=useState("");
  function generate(){
    const n=Math.max(1,Math.min(50,Math.floor(Number(count)||1)));
    if(kind==="paragraphs")setGenerated(Array.from({length:n},()=>loremText).join("\n\n"));
    else if(kind==="sentences"){
      const sentences=loremText.match(/[^.!?]+[.!?]+/g)||[];
      setGenerated(Array.from({length:n},(_,i)=>sentences[i%sentences.length].trim()).join(" "));
    }else{
      const words=loremText.replace(/[.,]/g,"").split(/\s+/);
      setGenerated(Array.from({length:n},(_,i)=>words[i%words.length]).join(" "));
    }
  }
  return <div className="tool-content"><div className="tool-form-grid"><Field label="Generate by"><select className="control-input" value={kind} onChange={(e)=>setKind(e.target.value)}><option value="paragraphs">Paragraphs</option><option value="sentences">Sentences</option><option value="words">Words</option></select></Field><Field label="Amount"><NumberInput value={count} min="1" max="50" onChange={(e)=>setCount(e.target.value)}/></Field></div><button className="button button-dark" onClick={generate}>Generate placeholder text <span>✳</span></button>{generated&&<OutputBox label="Your generated text" value={generated}><pre className="result-pre">{generated}</pre></OutputBox>}<ResetButton onClick={()=>{setGenerated("");setCount("3");}}/></div>;
}

const textTools={"word-character-counter":WordCharacterCounter,"case-converter":CaseConverter,"duplicate-line-remover":DuplicateLineRemover,"text-comparer":TextComparer,"lorem-ipsum-generator":LoremIpsumGenerator};
export default function TextTools({toolId}){const Component=textTools[toolId];return Component?<Component/>:null;}
