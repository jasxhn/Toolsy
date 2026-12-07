import { useMemo, useState } from "react";
import QRCode from "qrcode";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { facts } from "../data/tools.js";
import { CopyButton, Field, NumberInput, ResetButton } from "./shared.jsx";

const chartColors=["#396000","#F4BE38","#FF671A","#71951E","#DAB716","#587529","#EDDA5E","#FA3518"];
export function SimpleChartMaker(){
  const [raw,setRaw]=useState("Apples, 24\nOranges, 18\nPears, 32"),[type,setType]=useState("bar"),[data,setData]=useState(null),[error,setError]=useState("");
  function create(){
    const rows=raw.split(/\r?\n/).filter((line)=>line.trim()).map((line)=>{const comma=line.lastIndexOf(",");return comma<0?null:{name:line.slice(0,comma).trim(),value:Number(line.slice(comma+1).trim())};});
    if(!rows.length||rows.some((row)=>!row||!row.name||!Number.isFinite(row.value))){setError("Use one item per line in the format: label, number.");setData(null);return;}
    if(rows.length>30){setError("Keep your chart to 30 data points or fewer.");setData(null);return;}
    setData(rows);setError("");
  }
  const Chart=type==="line"?LineChart:type==="pie"?PieChart:BarChart;
  return <div className="tool-content"><div className="tool-form-grid chart-fields"><Field label="Chart type"><select className="control-input" value={type} onChange={(e)=>setType(e.target.value)}><option value="bar">Bar chart</option><option value="line">Line chart</option><option value="pie">Pie chart</option></select></Field><Field label="Your data · label, value"><textarea className="control-input text-area chart-input" value={raw} onChange={(e)=>setRaw(e.target.value)} placeholder={"Apples, 24\nOranges, 18"}/></Field></div><div className="action-row"><button className="button button-dark" onClick={create}>Create chart</button><ResetButton onClick={()=>{setRaw("");setData(null);setError("");}}/></div>{error&&<div className="form-error">{error}</div>}{data&&<div className="chart-wrap"><ResponsiveContainer width="100%" height={310}><Chart data={data} margin={{top:12,right:18,left:4,bottom:8}}>{type!=="pie"&&<><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ecebe4"/><XAxis dataKey="name" tick={{fill:"#77796e",fontSize:12}}/><YAxis tick={{fill:"#77796e",fontSize:12}}/><Tooltip/><Legend/></>}{type==="bar"&&<Bar dataKey="value" name="Value" radius={[7,7,0,0]}>{data.map((_item,i)=><Cell fill={chartColors[i%chartColors.length]} key={i}/>)}</Bar>}{type==="line"&&<Line dataKey="value" name="Value" type="monotone" stroke="#396000" strokeWidth={3} dot={{fill:"#F4BE38",stroke:"#396000",strokeWidth:2,r:5}}/>}{type==="pie"&&<><Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={108} label>{data.map((_item,i)=><Cell fill={chartColors[i%chartColors.length]} key={i}/>)}</Pie><Tooltip/><Legend/></>}</Chart></ResponsiveContainer></div>}</div>;
}

function parseCSV(text){
  const rows=[];let row=[],cell="",quoted=false;
  for(let i=0;i<text.length;i++){
    const char=text[i],next=text[i+1];
    if(char==='"'&&quoted&&next==='"'){cell+='"';i++;}
    else if(char==='"'){quoted=!quoted;}
    else if(char===","&&!quoted){row.push(cell);cell="";}
    else if((char==="\n"||char==="\r")&&!quoted){if(char==="\r"&&next==="\n")i++;row.push(cell);if(row.some((value)=>value!==""))rows.push(row);row=[];cell="";}
    else cell+=char;
  }
  row.push(cell);if(row.some((value)=>value!==""))rows.push(row);
  return rows;
}
export function CSVViewer(){
  const [rows,setRows]=useState([]),[filename,setFilename]=useState(""),[error,setError]=useState("");
  async function load(file){
    if(!file)return;
    if(!file.name.toLowerCase().endsWith(".csv")){setError("Please choose a .csv file.");return;}
    try{const content=await file.text();const parsed=parseCSV(content);if(!parsed.length){setError("This file is empty.");return;}if(parsed.length>501){setError("For a clear preview, files are limited to 500 data rows.");return;}const width=parsed[0].length;if(parsed.some((row)=>row.length>width)){setError("Rows have more columns than the header. Check the CSV format.");return;}setRows(parsed);setFilename(file.name);setError("");}
    catch{setError("Could not read this file.");}
  }
  const headers=rows[0]||[],body=rows.slice(1);
  return <div className="tool-content"><label className="upload-zone" onDragOver={(event)=>event.preventDefault()} onDrop={(event)=>{event.preventDefault();load(event.dataTransfer.files?.[0]);}}><input type="file" accept=".csv,text/csv" onChange={(e)=>load(e.target.files?.[0])}/><span className="upload-icon">↑</span><strong>Choose a CSV file</strong><small>or drop it right here · up to 500 data rows</small></label>{error&&<div className="form-error">{error}</div>}{rows.length>0&&<div className="csv-preview"><div className="csv-caption"><strong>{filename}</strong><span>{body.length} rows · {headers.length} columns</span></div><div className="table-scroll"><table><thead><tr>{headers.map((header,i)=><th key={i}>{header||`Column ${i+1}`}</th>)}</tr></thead><tbody>{body.map((row,i)=><tr key={i}>{headers.map((_header,j)=><td key={j}>{row[j]??""}</td>)}</tr>)}</tbody></table></div></div>}<p className="tool-note">Your file is read locally in your browser and is not uploaded.</p></div>;
}

const formulas=[
  ["SUM","=SUM(number1, [number2], …)","Adds values together.","=SUM(A1:A10)"],
  ["AVERAGE","=AVERAGE(number1, [number2], …)","Returns the arithmetic mean.","=AVERAGE(B2:B20)"],
  ["COUNT","=COUNT(value1, [value2], …)","Counts cells containing numbers.","=COUNT(A1:A10)"],
  ["COUNTA","=COUNTA(value1, [value2], …)","Counts non-empty cells.","=COUNTA(A1:A10)"],
  ["MAX","=MAX(number1, [number2], …)","Returns the largest value.","=MAX(C2:C50)"],
  ["MIN","=MIN(number1, [number2], …)","Returns the smallest value.","=MIN(C2:C50)"],
  ["IF","=IF(logical_test, value_if_true, value_if_false)","Returns one value when a condition is true, another when false.","=IF(A1>=50,\"Pass\",\"Retry\")"],
  ["SUMIF","=SUMIF(range, criteria, [sum_range])","Adds cells that meet a condition.","=SUMIF(A2:A20,\"Apples\",B2:B20)"],
  ["COUNTIF","=COUNTIF(range, criteria)","Counts cells that meet a condition.","=COUNTIF(B2:B30,\">=10\")"],
  ["AVERAGEIF","=AVERAGEIF(range, criteria, [average_range])","Averages cells that meet a condition.","=AVERAGEIF(A:A,\"East\",B:B)"],
  ["VLOOKUP","=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])","Looks for a value in the first table column.","=VLOOKUP(E2,A2:C20,3,FALSE)"],
  ["XLOOKUP","=XLOOKUP(lookup_value, lookup_array, return_array)","Finds a match and returns its corresponding value.","=XLOOKUP(E2,A:A,C:C)"],
  ["INDEX","=INDEX(array, row_num, [column_num])","Returns a value at a given position.","=INDEX(B2:B10,3)"],
  ["MATCH","=MATCH(lookup_value, lookup_array, [match_type])","Returns the position of a matching value.","=MATCH(\"Kiwi\",A2:A20,0)"],
  ["CONCAT","=CONCAT(text1, [text2], …)","Joins text from multiple cells or strings.","=CONCAT(A2,\" \",B2)"],
  ["TEXTJOIN","=TEXTJOIN(delimiter, ignore_empty, text1, …)","Joins text with a chosen delimiter.","=TEXTJOIN(\", \",TRUE,A2:A8)"],
  ["LEFT","=LEFT(text, [num_chars])","Returns characters from the start of text.","=LEFT(A2,4)"],
  ["RIGHT","=RIGHT(text, [num_chars])","Returns characters from the end of text.","=RIGHT(A2,3)"],
  ["MID","=MID(text, start_num, num_chars)","Returns characters from within text.","=MID(A2,2,5)"],
  ["LEN","=LEN(text)","Counts characters in a text string.","=LEN(A2)"],
  ["TRIM","=TRIM(text)","Removes extra spaces from text.","=TRIM(A2)"],
  ["UPPER","=UPPER(text)","Converts text to uppercase.","=UPPER(A2)"],
  ["LOWER","=LOWER(text)","Converts text to lowercase.","=LOWER(A2)"],
  ["PROPER","=PROPER(text)","Capitalizes the first letter of each word.","=PROPER(A2)"],
  ["ROUND","=ROUND(number, num_digits)","Rounds a number to a specified precision.","=ROUND(A2,2)"],
  ["ROUNDUP","=ROUNDUP(number, num_digits)","Rounds a number away from zero.","=ROUNDUP(A2,0)"],
  ["TODAY","=TODAY()","Returns the current date.","=TODAY()"],
  ["NOW","=NOW()","Returns the current date and time.","=NOW()"],
  ["IFERROR","=IFERROR(value, value_if_error)","Returns a fallback value if a formula errors.","=IFERROR(A2/B2,0)"],
  ["AND","=AND(logical1, [logical2], …)","Returns TRUE if every condition is true.","=AND(A2>0,B2<100)"],
  ["OR","=OR(logical1, [logical2], …)","Returns TRUE if any condition is true.","=OR(A2=\"Yes\",B2=\"Yes\")"],
  ["SUBTOTAL","=SUBTOTAL(function_num, ref1, [ref2], …)","Calculates a subtotal, optionally ignoring filtered rows.","=SUBTOTAL(9,B2:B100)"],
  ["UNIQUE","=UNIQUE(array)","Returns a list of distinct values.","=UNIQUE(A2:A100)"],
  ["FILTER","=FILTER(array, include, [if_empty])","Filters a range using a condition.","=FILTER(A2:C20,C2:C20=\"Open\")"],
  ["TEXT","=TEXT(value, format_text)","Formats a number as text in a chosen style.","=TEXT(A2,\"$#,##0.00\")"],
  ["ABS","=ABS(number)","Returns the absolute value of a number.","=ABS(A2-B2)"]
].map(([name,syntax,description,example])=>({name,syntax,description,example}));
export function ExcelFormulaReference(){
  const [query,setQuery]=useState("");
  const visible=useMemo(()=>formulas.filter((item)=>`${item.name} ${item.syntax} ${item.description} ${item.example}`.toLowerCase().includes(query.toLowerCase())),[query]);
  return <div className="tool-content"><input className="control-input formula-search" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search a formula, e.g. SUM or lookup..."/><div className="formula-caption">{visible.length} formulas · click copy to take the syntax</div><div className="formula-list">{visible.map((formula)=><article className="formula-card" key={formula.name}><div className="formula-card-heading"><strong>{formula.name}</strong><CopyButton value={formula.syntax} label="Copy syntax"/></div><code>{formula.syntax}</code><p>{formula.description}</p><small>Example: <code>{formula.example}</code></small></article>)}</div>{!visible.length&&<p className="tool-hint">No matching formulas. Try another search.</p>}</div>;
}

export function QRCodeGenerator(){
  const [text,setText]=useState("https://example.com"),[image,setImage]=useState(""),[error,setError]=useState("");
  async function generate(){if(!text.trim()){setError("Enter some text or a URL first.");setImage("");return;}try{setImage(await QRCode.toDataURL(text,{width:320,margin:2,color:{dark:"#396000",light:"#FFFFFF"},errorCorrectionLevel:"H"}));setError("");}catch{setError("Could not generate the QR code.");}}
  function download(){const link=document.createElement("a");link.href=image;link.download="toolsy-qr-code.png";link.click();}
  return <div className="tool-content"><Field label="Text or URL"><textarea className="control-input text-area qr-input" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Enter text or a web address..."/></Field><button className="button button-dark" onClick={generate}>Generate QR code</button>{error&&<div className="form-error">{error}</div>}{image&&<div className="qr-result"><img src={image} alt="Generated QR code"/><strong>Ready to scan</strong><button className="button button-outline" onClick={download}>Download PNG ↓</button></div>}<p className="tool-note">Created locally in your browser. The QR image does not expire.</p></div>;
}

export function RandomNumberGenerator(){
  const [min,setMin]=useState("1"),[max,setMax]=useState("100"),[count,setCount]=useState("1"),[numbers,setNumbers]=useState([]),[error,setError]=useState("");
  function generate(){if(min===""||max===""||count===""){setError("Enter a minimum, maximum and quantity.");return;}const lower=Number(min),upper=Number(max),n=Number(count);if(!Number.isSafeInteger(lower)||!Number.isSafeInteger(upper)||lower>upper){setError("Enter whole numbers with minimum no greater than maximum.");return;}if(!Number.isInteger(n)||n<1||n>100){setError("Choose between 1 and 100 numbers.");return;}const range=BigInt(upper)-BigInt(lower)+1n;if(range<BigInt(n)){setError("The range is too small to generate that many unique numbers.");return;}const ceiling=(1n<<64n)/range*range;const seen=new Set();while(seen.size<n){const words=new Uint32Array(2);crypto.getRandomValues(words);const sample=(BigInt(words[0])<<32n)|BigInt(words[1]);if(sample<ceiling)seen.add(Number(BigInt(lower)+sample%range));}setNumbers([...seen]);setError("");}
  return <div className="tool-content"><div className="tool-form-grid three-fields"><Field label="Minimum"><NumberInput value={min} onChange={(e)=>setMin(e.target.value)}/></Field><Field label="Maximum"><NumberInput value={max} onChange={(e)=>setMax(e.target.value)}/></Field><Field label="How many?"><NumberInput value={count} min="1" max="100" onChange={(e)=>setCount(e.target.value)}/></Field></div><span className="unique-option-label">✓ Numbers are unique (no repeats)</span>{error&&<div className="form-error">{error}</div>}<div className="action-row"><button className="button button-dark" onClick={generate}>Generate numbers <span>✳</span></button>{numbers.length>0&&<CopyButton value={numbers.join(", ")}/>}</div>{numbers.length>0&&<div className="random-number-results">{numbers.map((number,index)=><span key={`${number}-${index}`}>{number}</span>)}</div>}<ResetButton onClick={()=>{setNumbers([]);setError("");}}/></div>;
}

export function RandomFactsGenerator(){
  const [fact,setFact]=useState(null),[history,setHistory]=useState([]);
  function getFact(){const pool=facts.filter((item)=>item.id!==fact?.id);const next=pool[Math.floor(Math.random()*pool.length)];setFact(next);setHistory((old)=>[next,...old].slice(0,4));}
  return <div className="tool-content random-facts-content"><div className="random-fact-display"><span className="eyebrow">{fact?.category?.toUpperCase()||"A LITTLE SOMETHING TO LEARN"}</span><p>{fact?.text||"A curious fact is just one click away."}</p><span className="fact-ornament">✳</span></div><button className="button button-dark" onClick={getFact}>Tell me a fact <span>✳</span></button>{history.length>1&&<div className="fact-history"><span className="eyebrow">ALSO DISCOVERED</span>{history.slice(1).map((item)=><p key={item.id}>{item.text}</p>)}</div>}</div>;
}

const dataTools={"simple-chart-maker":SimpleChartMaker,"csv-viewer":CSVViewer,"excel-formula-reference":ExcelFormulaReference,"qr-code-generator":QRCodeGenerator,"random-number-generator":RandomNumberGenerator,"random-facts-generator":RandomFactsGenerator};
export default function DataTools({toolId}){const Component=dataTools[toolId];return Component?<Component/>:null;}
