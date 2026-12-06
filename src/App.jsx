import React, { useMemo, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import QRCode from "qrcode";

const TOOLS = [
  { id:"bmi", name:"BMI Calculator", category:"Calculators", icon:"⚖️", desc:"Check your body mass index." },
  { id:"age", name:"Age Calculator", category:"Calculators", icon:"🎂", desc:"Calculate your age in years, months and days." },
  { id:"emi", name:"EMI Calculator", category:"Calculators", icon:"💳", desc:"Estimate monthly loan payments." },
  { id:"gst", name:"GST Calculator", category:"Calculators", icon:"🧾", desc:"Calculate GST amount and total price." },
  { id:"discount", name:"Discount Calculator", category:"Calculators", icon:"🏷️", desc:"Find sale price and savings." },
  { id:"merge-pdf", name:"Merge PDF", category:"PDF Tools", icon:"📚", desc:"Combine multiple PDFs into one file." },
  { id:"split-pdf", name:"Split PDF", category:"PDF Tools", icon:"✂️", desc:"Extract one page from a PDF." },
  { id:"compress-image", name:"Image Compressor", category:"Image Tools", icon:"🗜️", desc:"Reduce image file size in your browser." },
  { id:"resize-image", name:"Image Resizer", category:"Image Tools", icon:"↔️", desc:"Resize an image to your chosen dimensions." },
  { id:"jpg-png", name:"JPG to PNG", category:"Image Tools", icon:"🖼️", desc:"Convert JPG, PNG and WebP images." },
  { id:"word-counter", name:"Word Counter", category:"Text Tools", icon:"🔢", desc:"Count words, characters and reading time." },
  { id:"case-converter", name:"Case Converter", category:"Text Tools", icon:"Aa", desc:"Change text to upper, lower and title case." },
  { id:"duplicate-lines", name:"Remove Duplicate Lines", category:"Text Tools", icon:"☷", desc:"Clean repeated lines from your text." },
  { id:"qr", name:"QR Code Generator", category:"Utilities", icon:"▦", desc:"Create a QR code from text or a URL." },
  { id:"password", name:"Password Generator", category:"Utilities", icon:"🔐", desc:"Generate a strong random password." }
];

const CATEGORIES = ["All Tools", "Calculators", "PDF Tools", "Image Tools", "Text Tools", "Utilities"];
const money = (n) => new Intl.NumberFormat("en-IN", { style:"currency", currency:"INR", maximumFractionDigits:2 }).format(Number(n) || 0);
const downloadBlob = (blob, name) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
};
const downloadText = (text, name, type="text/plain") => downloadBlob(new Blob([text], {type}), name);
const fileToImage = (file) => new Promise((resolve, reject) => {
  const img = new Image(); const url = URL.createObjectURL(file);
  img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
  img.onerror = reject; img.src = url;
});
const canvasBlob = (canvas, type, quality) => new Promise(resolve => canvas.toBlob(resolve, type, quality));

function Field({label, children, hint}) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}
function Result({children}) { return <div className="result-panel">{children}</div>; }
function ActionButton({children, onClick, disabled=false, secondary=false}) {
  return <button className={`action-btn ${secondary ? "secondary" : ""}`} onClick={onClick} disabled={disabled}>{children}</button>;
}

function ToolPanel({tool}) {
  const [values, setValues] = useState({});
  const [result, setResult] = useState(null);
  const [text, setText] = useState("");
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [qrData, setQrData] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const fileRef = useRef(null);
  const set = (key, value) => setValues(v => ({...v, [key]:value}));
  const input = (key, label, type="number", placeholder="") => <Field label={label}><input type={type} value={values[key] ?? ""} placeholder={placeholder} onChange={e=>set(key,e.target.value)} /></Field>;
  const select = (key,label,options) => <Field label={label}><select value={values[key] ?? options[0][0]} onChange={e=>set(key,e.target.value)}>{options.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></Field>;
  const fileInput = (multiple=false, accept="*/*") => <Field label="Choose file(s)"><input ref={fileRef} type="file" accept={accept} multiple={multiple} onChange={e=>{setFiles([...e.target.files]);setNotice("");}} /></Field>;
  const run = (fn) => { setResult(null); setNotice(""); fn(); };
  const onImage = async (mode) => {
    if (!files[0]) return setNotice("Please choose an image first.");
    try {
      setBusy(true);
      const img = await fileToImage(files[0]);
      const canvas = document.createElement("canvas");
      let w = img.naturalWidth, h = img.naturalHeight;
      if (mode === "resize") {
        w = Math.max(1, Number(values.width) || w);
        h = Math.max(1, Number(values.height) || h);
      }
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      const mime = mode === "convert" ? (values.format || "image/png") : "image/jpeg";
      const quality = mode === "compress" ? Math.min(1, Math.max(.1, Number(values.quality || 75)/100)) : .92;
      const blob = await canvasBlob(canvas, mime, quality);
      if (!blob) throw new Error("This image could not be processed.");
      const ext = mime.split("/")[1].replace("jpeg","jpg");
      downloadBlob(blob, `toolverse-${mode}.${ext}`);
      setResult(<><b>Done!</b><p>Your processed image has been downloaded.</p><p className="muted">Output: {w} × {h}px · {(blob.size/1024).toFixed(1)} KB</p></>);
    } catch(e) { setNotice(e.message || "Could not process this image."); }
    finally { setBusy(false); }
  };

  const content = (() => {
    switch(tool.id) {
      case "bmi": return <><div className="form-grid">{input("weight","Weight (kg)")}{input("height","Height (cm)")}</div><ActionButton onClick={()=>run(()=>{const w=+values.weight,h=+values.height/100;if(w>0&&h>0){const bmi=w/(h*h);setResult(<><b>Your BMI: {bmi.toFixed(1)}</b><p>{bmi<18.5?"Underweight":bmi<25?"Normal weight":bmi<30?"Overweight":"Obesity range"}</p><small className="muted">BMI is a screening measure, not a medical diagnosis.</small></>)}else setNotice("Enter a valid weight and height.");})}>Calculate BMI</ActionButton></>;
      case "age": return <>{input("dob","Date of birth","date")}<ActionButton onClick={()=>run(()=>{if(!values.dob)return setNotice("Select your date of birth.");const d=new Date(values.dob+"T00:00:00"), now=new Date();if(d>now)return setNotice("Date of birth cannot be in the future.");let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();if(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}setResult(<><b>{y} years, {m} months, {day} days</b><p>That is your age as of today.</p></>);})}>Calculate age</ActionButton></>;
      case "emi": return <><div className="form-grid">{input("principal","Loan amount (₹)")}{input("rate","Annual interest rate (%)")}{input("months","Loan tenure (months)")}</div><ActionButton onClick={()=>run(()=>{const p=+values.principal,r=+values.rate/1200,n=+values.months;if(p>0&&n>0&&r>=0){const emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);setResult(<><div className="result-big">{money(emi)}</div><p>Estimated monthly EMI</p><div className="result-row"><span>Total payment</span><b>{money(emi*n)}</b></div><div className="result-row"><span>Total interest</span><b>{money(emi*n-p)}</b></div></>)}else setNotice("Enter a valid loan amount, rate and tenure.");})}>Calculate EMI</ActionButton></>;
      case "gst": return <><div className="form-grid">{input("amount","Amount (₹)")}{input("gstRate","GST rate (%)")}</div>{select("gstMode","Calculation type",[["add","Add GST to amount"],["remove","Remove GST from inclusive amount"]])}<ActionButton onClick={()=>run(()=>{const a=+values.amount,r=+values.gstRate;if(a>0&&r>=0){const base=values.gstMode==="remove"?a/(1+r/100):a;const tax=values.gstMode==="remove"?a-base:base*r/100;setResult(<><div className="result-big">{money(values.gstMode==="remove"?base+0:base+tax)}</div><p>{values.gstMode==="remove"?"Base amount":"Total including GST"}</p><div className="result-row"><span>Base amount</span><b>{money(base)}</b></div><div className="result-row"><span>GST amount</span><b>{money(tax)}</b></div></>)}else setNotice("Enter a valid amount and GST rate.");})}>Calculate GST</ActionButton></>;
      case "discount": return <><div className="form-grid">{input("price","Original price (₹)")}{input("discount","Discount (%)")}</div><ActionButton onClick={()=>run(()=>{const p=+values.price,d=+values.discount;if(p>0&&d>=0&&d<=100){setResult(<><div className="result-big">{money(p*(1-d/100))}</div><p>Final price</p><div className="result-row"><span>You save</span><b>{money(p*d/100)}</b></div></>)}else setNotice("Enter a price and discount between 0 and 100.");})}>Calculate discount</ActionButton></>;
      case "merge-pdf": return <>{fileInput(true,"application/pdf")}<p className="helper">Select two or more PDF files. They will be combined in the order selected.</p><ActionButton disabled={busy} onClick={async()=>{if(files.length<2)return setNotice("Choose at least two PDF files.");try{setBusy(true);const merged=await PDFDocument.create();for(const f of files){const doc=await PDFDocument.load(await f.arrayBuffer());const pages=await merged.copyPages(doc,doc.getPageIndices());pages.forEach(p=>merged.addPage(p));}downloadBlob(new Blob([await merged.save()],{type:"application/pdf"}),"merged.pdf");setResult(<b>PDF files merged and downloaded successfully.</b>);}catch(e){setNotice("Could not merge these PDFs. Check that they are valid and not password-protected.");}finally{setBusy(false)}}}>{busy?"Working…":"Merge PDFs"}</ActionButton></>;
      case "split-pdf": return <>{fileInput(false,"application/pdf")}{input("page","Page number to extract (starts at 1)")}<p className="helper">This tool extracts one selected page into a new PDF.</p><ActionButton disabled={busy} onClick={async()=>{if(!files[0])return setNotice("Choose a PDF file.");try{setBusy(true);const doc=await PDFDocument.load(await files[0].arrayBuffer());const page=Number(values.page);if(!Number.isInteger(page)||page<1||page>doc.getPageCount())throw new Error("Enter a page number from 1 to "+doc.getPageCount()+".");const out=await PDFDocument.create();const [p]=await out.copyPages(doc,[page-1]);out.addPage(p);downloadBlob(new Blob([await out.save()],{type:"application/pdf"}),`page-${page}.pdf`);setResult(<b>Page {page} extracted successfully.</b>);}catch(e){setNotice(e.message || "Could not split this PDF.");}finally{setBusy(false)}}}>{busy?"Working…":"Extract page"}</ActionButton></>;
      case "compress-image": return <>{fileInput(false,"image/*")}{input("quality","Image quality (10–100)")}<p className="helper">The image is exported as JPEG. Lower quality usually means a smaller file.</p><ActionButton disabled={busy} onClick={()=>onImage("compress")}>{busy?"Processing…":"Compress image"}</ActionButton></>;
      case "resize-image": return <>{fileInput(false,"image/*")}<div className="form-grid">{input("width","Width (px)")}{input("height","Height (px)")}</div><ActionButton disabled={busy} onClick={()=>onImage("resize")}>{busy?"Processing…":"Resize image"}</ActionButton></>;
      case "jpg-png": return <>{fileInput(false,"image/*")}{select("format","Convert to",[["image/png","PNG"],["image/jpeg","JPG"],["image/webp","WebP"]])}<ActionButton disabled={busy} onClick={()=>onImage("convert")}>{busy?"Converting…":"Convert image"}</ActionButton></>;
      case "word-counter": {const words=text.trim()?text.trim().split(/\s+/).length:0;return <><Field label="Your text"><textarea rows="7" value={text} onChange={e=>setText(e.target.value)} placeholder="Paste or type your text here…" /></Field><div className="stats-grid"><div><b>{words}</b><small>Words</small></div><div><b>{text.length}</b><small>Characters</small></div><div><b>{text.replace(/\s/g,"").length}</b><small>No spaces</small></div><div><b>{Math.ceil(words/200)}</b><small>Reading min</small></div></div><ActionButton secondary onClick={()=>{setText("");setResult(null)}}>Clear text</ActionButton></>;}
      case "case-converter": return <><Field label="Your text"><textarea rows="6" value={text} onChange={e=>setText(e.target.value)} placeholder="Enter text to convert…" /></Field><div className="button-wrap"><ActionButton onClick={()=>setResult(<><Field label="UPPERCASE"><textarea readOnly rows="4" value={text.toUpperCase()} /></Field><ActionButton secondary onClick={()=>downloadText(text.toUpperCase(),"uppercase.txt")}>Download</ActionButton></>)}>UPPERCASE</ActionButton><ActionButton secondary onClick={()=>setResult(<><Field label="lowercase"><textarea readOnly rows="4" value={text.toLowerCase()} /></Field><ActionButton secondary onClick={()=>downloadText(text.toLowerCase(),"lowercase.txt")}>Download</ActionButton></>)}>lowercase</ActionButton><ActionButton secondary onClick={()=>{const t=text.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());setResult(<><Field label="Title Case"><textarea readOnly rows="4" value={t}/></Field><ActionButton secondary onClick={()=>downloadText(t,"title-case.txt")}>Download</ActionButton></>)}}>Title Case</ActionButton></div></>;
      case "duplicate-lines": return <><Field label="Paste lines"><textarea rows="7" value={text} onChange={e=>setText(e.target.value)} placeholder={"Apple\nBanana\nApple\nOrange"} /></Field><ActionButton onClick={()=>{const lines=text.split(/\r?\n/);const unique=[...new Set(lines)];setResult(<><b>{lines.length-unique.length} duplicate line(s) removed</b><Field label="Cleaned text"><textarea rows="6" readOnly value={unique.join("\n")}/></Field><ActionButton secondary onClick={()=>downloadText(unique.join("\n"),"cleaned-text.txt")}>Download result</ActionButton></>);}}>Remove duplicates</ActionButton></>;
      case "qr": return <><Field label="Text or URL"><input value={qrData} onChange={e=>setQrData(e.target.value)} placeholder="https://example.com" /></Field><ActionButton onClick={async()=>{if(!qrData.trim())return setNotice("Enter text or a URL.");try{const data=await QRCode.toDataURL(qrData,{width:320,margin:2});setResult(<div className="qr-result"><img src={data} alt="Generated QR code"/><ActionButton secondary onClick={()=>{const a=document.createElement("a");a.href=data;a.download="toolverse-qr.png";a.click()}}>Download QR code</ActionButton></div>)}catch(e){setNotice("Could not create QR code.")}}}>Generate QR code</ActionButton></>;
      case "password": return <>{input("length","Password length (8–64)")}<div className="check-row"><label><input type="checkbox" checked={values.upper??true} onChange={e=>set("upper",e.target.checked)}/> Uppercase</label><label><input type="checkbox" checked={values.lower??true} onChange={e=>set("lower",e.target.checked)}/> Lowercase</label><label><input type="checkbox" checked={values.numbers??true} onChange={e=>set("numbers",e.target.checked)}/> Numbers</label><label><input type="checkbox" checked={values.symbols??true} onChange={e=>set("symbols",e.target.checked)}/> Symbols</label></div><ActionButton onClick={()=>{const chars=(values.upper??true?"ABCDEFGHIJKLMNOPQRSTUVWXYZ":"")+(values.lower??true?"abcdefghijklmnopqrstuvwxyz":"")+(values.numbers??true?"0123456789":"")+(values.symbols??true?"!@#$%^&*()-_=+[]{}?":"");const len=Math.min(64,Math.max(8,Number(values.length)||16));if(!chars)return setNotice("Select at least one character type.");const arr=new Uint32Array(len);crypto.getRandomValues(arr);const pw=Array.from(arr,n=>chars[n%chars.length]).join("");setResult(<><Field label="Generated password"><input readOnly value={pw}/></Field><ActionButton secondary onClick={()=>navigator.clipboard?.writeText(pw).then(()=>setNotice("Password copied."))}>Copy password</ActionButton></>);}}>Generate password</ActionButton></>;
      default: return <p>This tool is not available yet.</p>;
    }
  })();

  return <div className="tool-panel">
    <div className="tool-panel-head"><span className="tool-icon large">{tool.icon}</span><div><div className="eyebrow">{tool.category}</div><h3>{tool.name}</h3><p>{tool.desc}</p></div></div>
    <div className="tool-form">{content}</div>
    {notice && <p className="notice" role="status">{notice}</p>}
    {result && <Result>{result}</Result>}
    <p className="privacy-note">🔒 Files and text are processed in your browser. Nothing is uploaded to our server.</p>
  </div>;
}

export default function App() {
  const [activeCategory,setActiveCategory]=useState("All Tools");
  const [search,setSearch]=useState("");
  const [selected,setSelected]=useState(null);
  const [menuOpen,setMenuOpen]=useState(false);
  const filtered=useMemo(()=>TOOLS.filter(t=>(activeCategory==="All Tools"||t.category===activeCategory)&&`${t.name} ${t.desc} ${t.category}`.toLowerCase().includes(search.toLowerCase())),[activeCategory,search]);
  const openTool=(tool)=>{setSelected(tool);window.location.hash=tool.id;document.getElementById("tool-workspace")?.scrollIntoView({behavior:"smooth",block:"start"});};
  const categories=[...new Set(TOOLS.map(t=>t.category))];
  return <div className="app-shell">
    <header className="header">
      <a className="brand" href="#home" onClick={()=>setSelected(null)}><span className="brand-symbol">T</span><span>ToolVerse <b>Hub</b></span></a>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
      <nav className={menuOpen?"nav open":"nav"}><a href="#home" onClick={()=>setMenuOpen(false)}>Home</a><a href="#tools" onClick={()=>setMenuOpen(false)}>All Tools</a><a href="#about" onClick={()=>setMenuOpen(false)}>About</a><a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a></nav>
      <a className="header-button" href="#tools">Explore tools <span>↗</span></a>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"></span> YOUR EVERYDAY DIGITAL TOOLKIT</div>
          <h1>Make everyday<br/><span>work feel effortless.</span></h1>
          <p>Free, simple and useful online tools for calculations, PDFs, images and text — all in one place.</p>
          <div className="hero-search"><span>⌕</span><input value={search} onChange={e=>{setSearch(e.target.value);setActiveCategory("All Tools")}} placeholder="Search any tool…" aria-label="Search tools"/><kbd>15 TOOLS</kbd></div>
          <div className="hero-points"><span>✓ No sign-up</span><span>✓ Free to use</span><span>✓ Browser-based</span></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-glow"></div><div className="visual-ring ring-one"></div><div className="visual-ring ring-two"></div>
          <div className="visual-center"><span>✦</span><b>15</b><small>USEFUL TOOLS</small></div>
          <div className="mini-card mini-one"><span className="mini-icon lilac">％</span><div><b>Calculators</b><small>Quick & accurate</small></div></div>
          <div className="mini-card mini-two"><span className="mini-icon peach">▤</span><div><b>PDF utilities</b><small>Simple document tools</small></div></div>
          <div className="mini-card mini-three"><span className="mini-icon mint">▧</span><div><b>Image & text</b><small>Ready in seconds</small></div></div>
        </div>
      </section>

      <section className="trust-strip"><div><b>15</b><span>Free tools</span></div><i></i><div><b>5</b><span>Categories</span></div><i></i><div><b>0</b><span>Sign-ups required</span></div><i></i><div><b>100%</b><span>Browser-based processing*</span></div></section>

      <section className="tools-section section" id="tools">
        <div className="section-top"><div><div className="eyebrow">THE TOOLKIT</div><h2>What can we help you <span>do today?</span></h2><p>Pick a tool and get things done in just a few clicks.</p></div><span className="result-count">{filtered.length} tools</span></div>
        <div className="category-tabs">{CATEGORIES.map(c=><button key={c} className={activeCategory===c?"active":""} onClick={()=>setActiveCategory(c)}>{c==="All Tools"?"✦":c==="Calculators"?"▦":c==="PDF Tools"?"▤":c==="Image Tools"?"▧":c==="Text Tools"?"≡":"✧"} <span>{c}</span></button>)}</div>
        <div className="tools-grid">{filtered.map((tool,i)=><button className={`tool-card ${selected?.id===tool.id?"selected":""}`} key={tool.id} onClick={()=>openTool(tool)}><div className="tool-card-top"><span className="tool-icon">{tool.icon}</span><span className="card-arrow">↗</span></div><span className="card-category">{tool.category}</span><h3>{tool.name}</h3><p>{tool.desc}</p><span className="use-tool">Use tool <b>→</b></span></button>)}</div>
        {!filtered.length&&<div className="empty-state">No tools found. Try a different search or category.</div>}
      </section>

      <section className="workspace section" id="tool-workspace">
        {selected ? <><div className="workspace-top"><div><div className="eyebrow">TOOL WORKSPACE</div><h2>Let's get it <span>done.</span></h2></div><button className="back-button" onClick={()=>{setSelected(null);history.replaceState(null,"",location.pathname+location.search)}}>← Back to all tools</button></div><ToolPanel key={selected.id} tool={selected}/></> :
          <div className="workspace-placeholder"><span className="placeholder-icon">✦</span><div><b>Your tool workspace</b><p>Select any tool above to get started. Your selected tool will appear here.</p></div><span className="placeholder-arrow">↑</span></div>}
      </section>

      <section className="why-section" id="about"><div className="section why-inner"><div className="why-copy"><div className="eyebrow">WHY TOOLVERSE HUB</div><h2>Less searching.<br/><span>More doing.</span></h2><p>We bring practical everyday utilities together in one clean, easy-to-use place.</p></div><div className="benefits"><div className="benefit"><span>⚡</span><div><b>Simple by design</b><p>Clear interfaces and focused features help you finish tasks faster.</p></div></div><div className="benefit"><span>🔒</span><div><b>Privacy-minded</b><p>Tools run in your browser. Your files are not sent to our server.</p></div></div><div className="benefit"><span>📱</span><div><b>Works across devices</b><p>Use ToolVerse Hub on desktop, tablet or mobile.</p></div></div></div></div></section>
      <section className="contact-section section" id="contact"><div><div className="eyebrow">GET IN TOUCH</div><h2>Have a suggestion?</h2><p>We'd love to hear what tool would make your day easier.</p></div><a className="contact-button" href="mailto:hello@toolversehub.com?subject=ToolVerse%20Hub%20Suggestion">Contact us <span>↗</span></a></section>
    </main>

<footer className="site-footer" id="footer">
  <div className="footer-container">

    <div className="footer-column footer-brand">
      <h2>ToolVerse <span>Hub</span></h2>
      <p>
        ToolVerse Hub provides free online calculators,
        PDF tools, image utilities and text tools.
        Simple, useful and easy-to-use tools for everyone.
      </p>
    </div>

    <div className="footer-column">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#tools">All Tools</a>
      <a href="#about">About Us</a>
      <a href="#contact">Contact Us</a>
    </div>

    <div className="footer-column">
      <h3>Legal</h3>
      <a href="/privacy-policy.html">Privacy Policy</a>
      <a href="/terms-and-conditions.html">Terms & Conditions</a>
      <a href="/disclaimer.html">Disclaimer</a>
    </div>

    <div className="footer-column">
      <h3>Support</h3>
      <a href="#contact">Help Center</a>
      <a href="#contact">Contact Support</a>
      <a href="#contact">Feedback</a>
    </div>

  </div>

  
<footer className="footer" id="footer">
  <div className="footer-container">

    <div className="footer-column">
      <h3>ToolVerse Hub</h3>
      <p>
        Free online tools for calculators, PDF,
        images and text utilities.
      </p>
    </div>

    <div className="footer-column">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#tools">All Tools</a>
      <a href="#about">About Us</a>
      <a href="#contact">Contact Us</a>
    </div>

    <div className="footer-column">
      <h3>Legal</h3>
      <a href="/privacy-policy.html">Privacy Policy</a>
      <a href="/terms-and-conditions.html">Terms &amp; Conditions</a>
      <a href="/disclaimer.html">Disclaimer</a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 ToolVerse Hub. All rights reserved.</p>
  </div>
</footer>

