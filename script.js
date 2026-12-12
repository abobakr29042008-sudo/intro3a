const $=id=>document.getElementById(id);
const BASES=[[2,"BIN"],[8,"OCT"],[10,"DEC"],[16,"HEX"]];
const rx={2:/^[01]+$/,8:/^[0-7]+$/,10:/^[0-9]+$/,16:/^[0-9a-f]+$/i};
const full={2:"binary",8:"octal",10:"decimal",16:"hexadecimal"};
const st={qf:10,qt:2,af:10};

// any base -> decimal (BigInt) -> any base
function toDec(s,b){let r=0n;for(const c of s)r=r*BigInt(b)+BigInt(parseInt(c,16));return r}
function fromDec(n,b){return n.toString(b).toUpperCase()}
function parse(v,b){
  v=v.trim().replace(/^0[xbo]/i,"").replace(/[\s_]/g,"");
  if(!v)return{};
  if(!rx[b].test(v))return{err:"That isn't a valid "+full[b]+" number."};
  return{val:toDec(v,b)};
}
const group=s=>s.replace(/\B(?=(.{4})+$)/g," ");
const show=(n,b)=>b===2?group(fromDec(n,2)):fromDec(n,b);

function pills(id,key,cb){
  const box=$(id);
  box.innerHTML=BASES.map(([b,l])=>`<button data-b="${b}">${l}</button>`).join("");
  const mark=()=>box.querySelectorAll("button").forEach(x=>x.classList.toggle("on",+x.dataset.b===st[key]));
  box.onclick=e=>{const b=e.target.dataset.b;if(!b)return;st[key]=+b;mark();cb()};
  mark();return mark;
}
const markQF=pills("q-from","qf",quick),markQT=pills("q-to","qt",quick),markAF=pills("a-from","af",all);

function quick(){
  const p=parse($("q-in").value,st.qf);
  $("q-err").textContent=p.err||"";
  $("q-out").textContent=p.val!==undefined?show(p.val,st.qt):"—";
}
function all(){
  const p=parse($("a-in").value,st.af);
  $("a-err").textContent=p.err||"";
  document.querySelectorAll(".item").forEach(el=>{
    el.querySelector(".val").textContent=p.val!==undefined?show(p.val,+el.dataset.b):"—";
  });
  $("meta").textContent=p.val!==undefined?"Size: "+fromDec(p.val,2).length+" bits":"";
}
$("q-in").oninput=quick;$("a-in").oninput=all;
$("swap").onclick=()=>{
  const out=$("q-out").textContent;
  [st.qf,st.qt]=[st.qt,st.qf];
  if(out!=="—")$("q-in").value=out.replace(/\s/g,"");
  markQF();markQT();quick();
};
function copy(text,btn){
  if(!text||text==="—")return;
  try{navigator.clipboard.writeText(text.replace(/\s/g,""))}catch(e){}
  const old=btn.textContent;btn.textContent="Copied ✓";setTimeout(()=>btn.textContent=old,1200);
}
$("q-copy").onclick=e=>copy($("q-out").textContent,e.target);
document.querySelectorAll(".item .copy").forEach(b=>b.onclick=e=>copy(e.target.parentNode.querySelector(".val").textContent,e.target));

// Theme: follows the system, button overrides it
const root=document.documentElement,mq=matchMedia("(prefers-color-scheme:dark)");
const isDark=()=>root.dataset.theme?root.dataset.theme==="dark":mq.matches;
const icon=()=>$("theme").textContent=isDark()?"☀️":"🌙";
$("theme").onclick=()=>{root.dataset.theme=isDark()?"light":"dark";icon()};
mq.addEventListener("change",()=>{if(!root.dataset.theme)icon()});icon();
