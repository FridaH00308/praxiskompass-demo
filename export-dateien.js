// Baut echte Word- (.docx) und Excel-Dateien (.xlsx) direkt im Browser, ohne fremde Bibliothek.
// Beide Formate sind ZIP-Archive mit XML darin. Es werden keine Daten verschickt.
// Aufruf: ExportDateien.word(daten) und ExportDateien.excel(blaetter) liefern je ein Blob.
(function(){
"use strict";
const enc=new TextEncoder();
// Zeichen, die in XML verboten sind (z. B. Steuerzeichen aus kopiertem Text), entfernen – sonst öffnet Word die Datei nicht.
const esc=s=>(s==null?"":String(s)).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,"")
  .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g,m=>m.length===2?m:"")
  .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';

/* ---------- ZIP (ohne Komprimierung) ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;};
function zip(files,type){
  const now=new Date(), time=now.getHours()<<11|now.getMinutes()<<5|now.getSeconds()>>1, date=(now.getFullYear()-1980)<<9|(now.getMonth()+1)<<5|now.getDate();
  const parts=[], central=[]; let pos=0;
  files.forEach(([name,content])=>{
    const n=enc.encode(name), d=typeof content==="string"?enc.encode(content):content, crc=crc32(d);
    const head=(sig,extra)=>{ const v=new DataView(new ArrayBuffer(extra?46:30)); let o=0; const u2=x=>{v.setUint16(o,x,true);o+=2;}, u4=x=>{v.setUint32(o,x,true);o+=4;};
      u4(sig); if(extra)u2(20); u2(20); u2(0x0800); u2(0); u2(time); u2(date); u4(crc); u4(d.length); u4(d.length); u2(n.length); u2(0);
      if(extra){ u2(0);u2(0);u2(0);u4(0);u4(pos); } return new Uint8Array(v.buffer); };
    central.push(head(0x02014b50,true),n);
    const h=head(0x04034b50,false); parts.push(h,n,d); pos+=h.length+n.length+d.length;
  });
  const size=central.reduce((s,x)=>s+x.length,0), e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true); e.setUint16(8,files.length,true); e.setUint16(10,files.length,true); e.setUint32(12,size,true); e.setUint32(16,pos,true);
  return new Blob([...parts,...central,new Uint8Array(e.buffer)],{type});
}
const RT="http://schemas.openxmlformats.org/officeDocument/2006/relationships/";
const rels=l=>X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+l.map(([t,target],i)=>`<Relationship Id="rId${i+1}" Type="${RT}${t}" Target="${target}"/>`).join("")+"</Relationships>";
const types=(ov,png)=>X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
  +(png?'<Default Extension="png" ContentType="image/png"/>':"")+ov.map(([p,t])=>`<Override PartName="${p}" ContentType="application/vnd.openxmlformats-officedocument.${t}+xml"/>`).join("")+"</Types>";

const NAVY="1E3A8A", LIGHT="EFF6FF", LINE="CBD5E1", GREY="6B7280";
const P=x=>x==null?"–":Math.round(x*100)+" %";
const N=x=>x==null?"–":String(x);
const D1=x=>x==null?"–":(Math.round(x*10)/10).toFixed(1).replace(".",",");

/* ---------- Word ---------- */
const run=(t,o={})=>`<w:r><w:rPr>${o.b?"<w:b/>":""}${o.col?`<w:color w:val="${o.col}"/>`:""}${o.sz?`<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>`:""}</w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const para=(runs="",o={})=>`<w:p><w:pPr>${o.style?`<w:pStyle w:val="${o.style}"/>`:""}${o.next?"<w:keepNext/>":""}${o.pb?"<w:pageBreakBefore/>":""}${o.before!=null||o.after!=null?`<w:spacing${o.before!=null?` w:before="${o.before}"`:""}${o.after!=null?` w:after="${o.after}"`:""}/>`:""}${o.al?`<w:jc w:val="${o.al}"/>`:""}</w:pPr>${runs}</w:p>`;
const cell=(w,content,o={})=>`<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${o.span>1?`<w:gridSpan w:val="${o.span}"/>`:""}${o.fill?`<w:shd w:val="clear" w:color="auto" w:fill="${o.fill}"/>`:""}<w:vAlign w:val="${o.va||"center"}"/></w:tcPr>${content}</w:tc>`;
const row=(cells,o={})=>`<w:tr><w:trPr><w:cantSplit/>${o.h?`<w:trHeight w:val="${o.h}" w:hRule="atLeast"/>`:""}${o.head?"<w:tblHeader/>":""}</w:trPr>${cells.join("")}</w:tr>`;
const table=(ws,rows,border=true)=>`<w:tbl><w:tblPr><w:tblW w:w="${ws.reduce((a,b)=>a+b,0)}" w:type="dxa"/><w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(s=>`<w:${s} w:val="${border&&!/left|right|insideV/.test(s)?"single":"nil"}" w:sz="4" w:space="0" w:color="${LINE}"/>`).join("")}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${ws.map(w=>`<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>${rows.join("")}</w:tbl>`;
const txt=(t,o={})=>para(run(t,{b:o.b,sz:o.sz||19,col:o.col}),{al:o.al,after:0,next:o.next});
const H=(t,pb)=>para(run(t),{style:"Heading1",pb});
const note=t=>para(run(t,{sz:19,col:GREY}),{after:80,next:true});
// Tabelle: erste Spalte links, alle anderen mittig. Eine Zeile als Text = Zwischenüberschrift.
function simple(ws,head,rows){
  const al=i=>i?"center":undefined;
  return table(ws,[row(ws.map((w,i)=>cell(w,txt(head[i],{b:true,sz:18,col:NAVY,al:al(i)}),{fill:LIGHT})),{head:true}),
    ...rows.map(r=>typeof r==="string"?row([cell(ws.reduce((a,b)=>a+b,0),txt(r,{b:true,next:true}),{fill:"F3F4F6",span:ws.length})]):row(ws.map((w,i)=>cell(w,txt(r[i],{al:al(i),b:r.fett})))))]);
}
const W=9638, HALF=W/2;
/* d: {praxis,name,stelle,runde,zeitraum,logo:{png:Uint8Array,w,h}|null,zwischenstand,maOffen,
      werte:{fk,ma,gleich}, staerken/entwicklung:[{name,b}], gespraech:[{name,fk,ma}],
      bereiche:[{name,fk,ma,gleich,team}], gesamt:{…}, teamKriterien:bool,
      teamfragen:[{name,fk,ma,team}], teamAnzahl, kriterien:[{bereich,items:[{name,g,fk,ma,team}]}]} */
function word(d){
  const b=[], round=[d.runde,d.zeitraum].filter(Boolean).join(" · ");
  let logo="";
  if(d.logo){ const maxW=1764000, maxH=540000, f=Math.min(maxW/d.logo.w,maxH/d.logo.h), cx=Math.round(d.logo.w*f), cy=Math.round(d.logo.h*f);
    logo=`<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="1" name="Logo" descr="${esc("Logo von "+d.praxis)}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="1" name="logo.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId5"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`; }
  b.push(table([6638,3000],[row([cell(6638,para(run("Mitarbeitergespräch"),{style:"Title"})+para(run("Stärken- und Kompetenzprofil",{sz:22,col:GREY}),{after:0})),cell(3000,para(logo,{al:"right",after:0}))],{h:900})],false));
  b.push(para("",{after:60}));
  const iw=[2300,2500,2838,2000];
  b.push(table(iw,[row([["Mitarbeiter:in",d.name],["Stelle",d.stelle||"–"],["Runde",round||"–"],["Gespräch am","_______________"]].map(([l,v],i)=>cell(iw[i],txt(l,{sz:17,col:GREY})+txt(v,{b:true,sz:20}),{va:"top"})))],false));
  if(d.zwischenstand) b.push(para(run(d.zwischenstand,{sz:19,col:"92400E"}),{before:160,after:0}));
  b.push(H("Auf einen Blick"));
  const kw=[3212,3213,3213];
  b.push(table(kw,[row([["Bewertung Praxisleitung",d.werte.fk],["Selbsteinschätzung",d.werte.ma],["Übereinstimmung",d.werte.gleich]].map(([l,v],i)=>cell(kw[i],para(run(P(v),{b:true,sz:40,col:NAVY}),{al:"center",after:0})+txt(l,{sz:18,col:GREY,al:"center"}),{fill:LIGHT})),{h:900})],false));
  const list=(l,empty)=>l.length?l.map(a=>para(run(a.name,{sz:20})+run("  "+a.b+" von 5",{sz:18,col:GREY}),{style:"ListBullet",after:40})).join(""):para(run(empty,{sz:19,col:GREY}),{after:40});
  b.push(para("",{after:60}));
  b.push(table([HALF,HALF],[row([cell(HALF,para(run("Stärken",{b:true,sz:22,col:"166534"}),{after:60})+list(d.staerken,"Noch keine Kriterien mit 4 oder 5 bewertet."),{va:"top"}),
    cell(HALF,para(run("Entwicklungsfelder",{b:true,sz:22,col:"92400E"}),{after:60})+list(d.entwicklung,"Keine Kriterien mit 3 oder weniger bewertet."),{va:"top"})])],false));
  b.push(H("Darüber sollten wir sprechen"));
  if(d.gespraech.length){ b.push(note("Hier liegen die Einschätzungen am weitesten auseinander."));
    b.push(simple([5638,1300,1300,1400],["Kriterium","Leitung","Selbst","Unterschied"],d.gespraech.map(a=>[a.name,N(a.fk),N(a.ma),(a.ma>a.fk?"Selbst +":"Leitung +")+Math.abs(a.ma-a.fk)]))); }
  else b.push(para(run(d.maOffen?"Beide Einschätzungen liegen nirgends 2 oder mehr Punkte auseinander.":"Die Selbsteinschätzung liegt noch nicht vor.",{sz:19,col:GREY})));
  b.push(H("Vereinbarungen",true)); b.push(note("Zum Ausfüllen im Gespräch, am Computer oder von Hand."));
  const vw=[3238,3200,1700,1500];
  b.push(table(vw,[row(["Ziel","Was tun wir dafür?","Wer hilft?","Bis wann?"].map((h,i)=>cell(vw[i],txt(h,{b:true,sz:18,col:NAVY}),{fill:LIGHT})),{head:true}),...[0,1,2,3].map(()=>row(vw.map(w=>cell(w,txt(" "))),{h:800}))]));
  b.push(H("Notizen")); b.push(table([W],[row([cell(W,txt(" "),{va:"top"})],{h:2200})]));
  b.push(para("",{after:500}));
  b.push(table([HALF,HALF],[row(["Datum, Unterschrift Praxisleitung","Datum, Unterschrift Mitarbeiter:in"].map(t=>cell(HALF,txt("_________________________________")+txt(t,{sz:17,col:GREY}))))],false));
  b.push(H("Ergebnis je Bereich",true));
  const tk=d.teamKriterien, vals=tk?["Leitung","Selbst","Ø Team","Gleiche Sicht"]:["Leitung","Selbst","Gleiche Sicht"], vwid=tk?[950,950,950,1100]:[1200,1200,1300], c0=W-2000-vwid.reduce((a,x)=>a+x,0);
  const bw=[c0,...Array(10).fill(200),...vwid];
  b.push(table(bw,[row([cell(c0,txt("Bereich",{b:true,sz:18,col:NAVY}),{fill:LIGHT}),cell(2000,txt("Leitung im Bild",{b:true,sz:18,col:NAVY}),{fill:LIGHT,span:10}),...vals.map((h,i)=>cell(vwid[i],txt(h,{b:true,sz:18,col:NAVY,al:"center"}),{fill:LIGHT}))],{head:true}),
    ...[...d.bereiche,{...d.gesamt,name:"Gesamt",fett:true}].map(x=>row([cell(c0,txt(x.name,{b:x.fett})),...Array.from({length:10},(_,i)=>cell(200,para(run("",{sz:8}),{after:0}),{fill:(i+.5)/10<(x.fk||0)?"2563EB":"E5E7EB"})),
      ...(tk?[x.fk,x.ma,x.team,x.gleich]:[x.fk,x.ma,x.gleich]).map((v,i)=>cell(vwid[i],txt(P(v),{b:x.fett,al:"center"})))]))]));
  if(tk) b.push(para(run("Team = Durchschnitt aus "+d.teamAnzahl+" Rückmeldung"+(d.teamAnzahl===1?"":"en")+", ohne Namen. Zählt nicht in die Bewertung der Leitung.",{sz:18,col:GREY}),{before:80}));
  if(d.teamfragen.length){ const t=d.teamAnzahl>0;
    b.push(H(t?"Rückmeldungen aus dem Team":"Zusammenarbeit im Team"));
    b.push(note(t?"Durchschnitt aus "+d.teamAnzahl+" Rückmeldung"+(d.teamAnzahl===1?"":"en")+", ohne Namen. Zählt nicht in die Prozentwerte.":"Zählt nicht in die Prozentwerte."));
    b.push(simple(t?[5738,1300,1300,1300]:[7038,1300,1300],["Frage","Leitung","Selbst",...(t?["Ø Team"]:[])],d.teamfragen.map(x=>[x.name,N(x.fk),N(x.ma),...(t?[D1(x.team)]:[])]))); }
  b.push(H("Alle Kriterien im Einzelnen",true));
  b.push(note("Wichtigkeit: 1 gering, 2 wichtig, 3 sehr wichtig. Bewertung: 1 unzureichend bis 5 sehr gut. k. A. = kann nicht beurteilt werden."));
  b.push(simple(tk?[4838,1200,1200,1200,1200]:[5738,1300,1300,1300],["Kriterium","Wichtigkeit","Leitung","Selbst",...(tk?["Ø Team"]:[])],
    d.kriterien.flatMap(s=>[s.bereich,...s.items.map(x=>[x.name,N(x.g||null),N(x.fk),N(x.ma),...(tk?[D1(x.team)]:[])])])));
  b.push(para("",{after:0}));
  const NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const fp=`<w:rPr><w:color w:val="${GREY}"/><w:sz w:val="16"/></w:rPr>`, fld=f=>`<w:r>${fp}<w:fldChar w:fldCharType="begin"/></w:r><w:r>${fp}<w:instrText xml:space="preserve"> ${f} </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r>${fp}<w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>`;
  const g={sz:16,col:GREY};
  const foot=X+`<w:ftr ${NS}>${para(run("Seite ",g)+fld("PAGE")+run(" von ",g)+fld("NUMPAGES"),{al:"center",after:0})}</w:ftr>`;
  const sty=(id,nm,sz,bef,aft,ol)=>`<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${nm}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="${bef}" w:after="${aft}"/>${ol||""}</w:pPr><w:rPr><w:b/><w:color w:val="${NAVY}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr></w:style>`;
  const styles=X+`<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="de-DE"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${sty("Title","Title",40,0,40)}${sty("Heading1","heading 1",26,320,120,'<w:outlineLvl w:val="0"/>')}<w:style w:type="paragraph" w:styleId="ListBullet"><w:name w:val="List Bullet"/><w:basedOn w:val="Normal"/><w:pPr><w:numPr><w:numId w:val="1"/></w:numPr></w:pPr></w:style></w:styles>`;
  const num=X+`<w:numbering ${NS}><w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="260" w:hanging="260"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`;
  const settings=X+`<w:settings ${NS}><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>`;
  const doc=X+`<w:document ${NS}><w:body>${b.join("")}<w:sectPr><w:footerReference w:type="default" r:id="rId3"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="1134" w:bottom="1000" w:left="1134" w:header="600" w:footer="500" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const T="wordprocessingml.";
  return zip([["[Content_Types].xml",types([["/word/document.xml",T+"document.main"],["/word/styles.xml",T+"styles"],["/word/numbering.xml",T+"numbering"],["/word/footer1.xml",T+"footer"],["/word/settings.xml",T+"settings"]],!!d.logo)],
    ["_rels/.rels",rels([["officeDocument","word/document.xml"]])],["word/document.xml",doc],
    ["word/_rels/document.xml.rels",rels([["styles","styles.xml"],["numbering","numbering.xml"],["footer","footer1.xml"],["settings","settings.xml"],...(d.logo?[["image","media/logo.png"]]:[])])],
    ["word/styles.xml",styles],["word/numbering.xml",num],["word/footer1.xml",foot],["word/settings.xml",settings],...(d.logo?[["word/media/logo.png",d.logo.png]]:[])],
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
}

/* ---------- Excel ---------- */
const col=n=>{let s="";for(;n>0;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;};
// Zellformate: 0 Text, 1 Titel, 2 Hinweis, 3 Kopf links, 4 Kopf mittig, 5 Text (Zeile), 6 mittig, 7 Prozent, 8 eine Nachkommastelle, 9 Unterschied mit Vorzeichen
const FMT={text:5,zahl:6,prozent:7,schnitt:8,diff:9};
const FARBE={blau3:0,blau2:1,blau1:2,gelb:3,gruen:4};
/* blaetter: [{name,hinweis,kopf:[],kopfHoehe,zeilen:[[]],breiten:[],art:["text"|"zahl"|…],filter,fix (feste Spalten),fuss:[],
              regeln:[{von,bis (Spalten ab 1),typ:"balken"} | {von,bis,op,werte:[],farbe}]}] */
function excel(blaetter){
  const sheets=blaetter.map(s=>{
    const nC=s.kopf.length, last=4+s.zeilen.length;
    const str=(r,c,v,st)=>`<c r="${col(c)}${r}" s="${st}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`;
    const rows=[`<row r="1" ht="22" customHeight="1">${str(1,1,s.name,1)}</row>`];
    if(s.hinweis) rows.push(`<row r="2">${str(2,1,s.hinweis,2)}</row>`);
    rows.push(`<row r="4" ht="${s.kopfHoehe||32}" customHeight="1">${s.kopf.map((h,j)=>str(4,j+1,h,s.art[j]==="text"?3:4)).join("")}</row>`);
    s.zeilen.forEach((z,i)=>rows.push(`<row r="${5+i}">${z.map((v,j)=>typeof v==="number"&&isFinite(v)?`<c r="${col(j+1)}${5+i}" s="${FMT[s.art[j]]}"><v>${v}</v></c>`:str(5+i,j+1,v==null?"–":v,FMT[s.art[j]])).join("")}</row>`));
    (s.fuss||[]).forEach((f,i)=>rows.push(`<row r="${last+2+i}">${str(last+2+i,1,f,2)}</row>`));
    let prio=0;
    const cf=s.zeilen.length?(s.regeln||[]).map(r=>`<conditionalFormatting sqref="${col(r.von)}5:${col(r.bis)}${last}"><cfRule ${r.typ==="balken"?"":`dxfId="${FARBE[r.farbe]}" `}type="${r.typ==="balken"?"dataBar":"cellIs"}" priority="${++prio}"${r.op?` operator="${r.op}"`:""}>${r.typ==="balken"?'<dataBar><cfvo type="num" val="0"/><cfvo type="num" val="1"/><color rgb="FF93C5FD"/></dataBar>':r.werte.map(w=>`<formula>${w}</formula>`).join("")}</cfRule></conditionalFormatting>`).join(""):"";
    const fix=s.fix||1;
    return X+`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:${col(nC)}${last}"/><sheetViews><sheetView showGridLines="0"${s===blaetter[0]?' tabSelected="1"':""} workbookViewId="0"><pane xSplit="${fix}" ySplit="4" topLeftCell="${col(fix+1)}5" activePane="bottomRight" state="frozen"/><selection pane="topRight"/><selection pane="bottomLeft"/><selection pane="bottomRight" activeCell="${col(fix+1)}5" sqref="${col(fix+1)}5"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="14"/><cols>${s.breiten.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${rows.join("")}</sheetData>${s.filter&&s.zeilen.length?`<autoFilter ref="A4:${col(nC)}${last}"/>`:""}${cf}<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`;
  });
  const F=(o="",sz=10,c="FF1F2937")=>`<font>${o}<sz val="${sz}"/><color rgb="${c}"/><name val="Arial"/><family val="2"/></font>`;
  const fill=c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`;
  const xf=(n,f,fi,b,h,wrap)=>`<xf numFmtId="${n}" fontId="${f}" fillId="${fi}" borderId="${b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${h}" vertical="${fi?"center":"top"}"${wrap?' wrapText="1"':""}/></xf>`;
  const styles=X+`<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="0\\ %"/><numFmt numFmtId="165" formatCode="0.0"/><numFmt numFmtId="166" formatCode="+0;-0;0"/></numFmts><fonts count="4">${F()}${F("<b/>",16,"FF"+NAVY)}${F("",10,"FF"+GREY)}${F("<b/>",10,"FFFFFFFF")}</fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fill(NAVY)}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top/><bottom style="thin"><color rgb="FFE5E7EB"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>${xf(0,1,0,0,"left")}${xf(0,2,0,0,"left")}${xf(0,3,2,0,"left",1)}${xf(0,3,2,0,"center",1)}${xf(0,0,0,1,"left",1)}${xf(0,0,0,1,"center")}${xf(164,0,0,1,"center")}${xf(165,0,0,1,"center")}${xf(166,0,0,1,"center")}</cellXfs><cellStyles count="1"><cellStyle name="Standard" xfId="0" builtinId="0"/></cellStyles><dxfs count="5">${["93C5FD","DBEAFE","F1F5F9","FDE68A","BBF7D0"].map(c=>`<dxf><fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor rgb="FF${c}"/></patternFill></fill></dxf>`).join("")}</dxfs></styleSheet>`;
  const q=s=>"'"+esc(s).replace(/'/g,"''")+"'";
  const names=blaetter.map((s,i)=>s.filter&&s.zeilen.length?`<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">${q(s.name)}!$A$4:$${col(s.kopf.length)}$${4+s.zeilen.length}</definedName>`:"").join("")
    +blaetter.map((s,i)=>`<definedName name="_xlnm.Print_Titles" localSheetId="${i}">${q(s.name)}!$4:$4</definedName>`).join("");
  const wb=X+`<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${blaetter.map((s,i)=>`<sheet name="${esc(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets><definedNames>${names}</definedNames></workbook>`;
  const T="spreadsheetml.";
  return zip([["[Content_Types].xml",types([["/xl/workbook.xml",T+"sheet.main"],["/xl/styles.xml",T+"styles"],...blaetter.map((_,i)=>[`/xl/worksheets/sheet${i+1}.xml`,T+"worksheet"])])],
    ["_rels/.rels",rels([["officeDocument","xl/workbook.xml"]])],["xl/workbook.xml",wb],
    ["xl/_rels/workbook.xml.rels",rels([...blaetter.map((_,i)=>["worksheet",`worksheets/sheet${i+1}.xml`]),["styles","styles.xml"]])],
    ["xl/styles.xml",styles],...sheets.map((x,i)=>[`xl/worksheets/sheet${i+1}.xml`,x])],
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}
window.ExportDateien={word,excel};
})();
