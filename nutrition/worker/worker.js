/* Cloudflare Worker for the macro calculator.
   POST /scan  {image:<base64 jpeg>}  -> reads a nutrition label with Gemini
   GET  /code/<barcode>               -> shared barcode memory (needs KV binding CODES)
   PUT  /code/<barcode>               -> saves a product for a barcode
   Secrets/vars: GEMINI_KEY (secret), MODEL (optional, default gemini-flash-latest),
   ALLOWED_ORIGIN (optional, default https://smirnov-train.github.io) */
const SCHEMA={type:'OBJECT',properties:{
  name:{type:'STRING',nullable:true},
  barcode:{type:'STRING',nullable:true},
  serving_g:{type:'NUMBER',nullable:true},
  per100:{type:'OBJECT',nullable:true,properties:{kcal:{type:'NUMBER',nullable:true},protein:{type:'NUMBER',nullable:true},fat:{type:'NUMBER',nullable:true},carbs:{type:'NUMBER',nullable:true}}},
  per_serving:{type:'OBJECT',nullable:true,properties:{kcal:{type:'NUMBER',nullable:true},protein:{type:'NUMBER',nullable:true},fat:{type:'NUMBER',nullable:true},carbs:{type:'NUMBER',nullable:true}}}
}};
const PROMPT=`You read the nutrition facts table on a food package photo (Ukrainian, Russian or English, possibly curved or glary).
Return JSON only. Rules:
- per100: values printed in the column "per 100 g" / "на 100 г" / "в 100 г" (or per 100 ml). protein = Білки/Белки, fat = Жири/Жиры (total fat only, not saturated), carbs = Вуглеводи/Углеводы (total carbohydrates, not "of which sugars").
- per_serving: values in the "per serving / на порцію / в порции / в 1 батончике" column, if such a column exists. serving_g = grams of one serving if printed.
- If a column does not exist, use null for it. Never calculate or guess numbers that are not printed. Use a dot as the decimal separator.
- name: product name and brand if visible, else null. barcode: digits under the barcode if clearly readable (8-14 digits), else null.`;
const cors=o=>({'Access-Control-Allow-Origin':o,'Access-Control-Allow-Methods':'GET,PUT,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'});
const json=(d,s,h)=>new Response(JSON.stringify(d),{status:s||200,headers:{'Content-Type':'application/json',...h}});
const num=v=>typeof v==='number'&&isFinite(v)&&v>=0&&v<=1000?Math.round(v*10)/10:null;
const norm=o=>o?{kcal:num(o.kcal),P:num(o.protein),F:num(o.fat),C:num(o.carbs)}:null;
const has=o=>o&&(o.P!=null||o.F!=null||o.C!=null);
export default{async fetch(req,env){
  const origin=env.ALLOWED_ORIGIN||'https://smirnov-train.github.io',h=cors(origin),u=new URL(req.url);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:h});
  if(req.headers.get('Origin')&&req.headers.get('Origin')!==origin)return json({error:'forbidden'},403,h);
  const m=u.pathname.match(/^\/code\/(\d{6,14})$/);
  if(m){
    if(!env.CODES)return json({error:'no storage'},404,h);
    if(req.method==='GET'){const v=await env.CODES.get(m[1]);return v?new Response(v,{headers:{'Content-Type':'application/json',...h}}):json({error:'not found'},404,h)}
    if(req.method==='PUT'){const b=await req.json().catch(()=>null);if(!b||typeof b.n!=='string')return json({error:'bad'},400,h);
      const rec={n:b.n.slice(0,120),basis:b.basis==='portion'?'portion':'100',P:String(num(+b.P)||0),F:String(num(+b.F)||0),C:String(num(+b.C)||0),g:String(num(+b.g)||'')};
      await env.CODES.put(m[1],JSON.stringify(rec));return json({ok:1},200,h)}
  }
  if(u.pathname==='/scan'&&req.method==='POST'){
    if(!env.GEMINI_KEY)return json({error:'no key'},500,h);
    const b=await req.json().catch(()=>null);
    if(!b||typeof b.image!=='string'||b.image.length>5e6)return json({error:'bad image'},400,h);
    const model=env.MODEL||'gemini-flash-latest';
    const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',
      headers:{'Content-Type':'application/json','x-goog-api-key':env.GEMINI_KEY},
      body:JSON.stringify({contents:[{parts:[{text:PROMPT},{inline_data:{mime_type:'image/jpeg',data:b.image}}]}],
        generationConfig:{temperature:0,responseMimeType:'application/json',responseSchema:SCHEMA}})});
    if(!r.ok)return json({error:'gemini '+r.status},502,h);
    const j=await r.json();let t=j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts&&j.candidates[0].content.parts[0]&&j.candidates[0].content.parts[0].text,d;
    try{d=JSON.parse(t)}catch(e){return json({error:'unreadable'},502,h)}
    const out={name:typeof d.name==='string'?d.name.slice(0,120):null,barcode:/^\d{8,14}$/.test(d.barcode||'')?d.barcode:null,serving_g:num(d.serving_g),per100:norm(d.per100),per_serving:norm(d.per_serving)};
    if(!has(out.per100))out.per100=null;if(!has(out.per_serving))out.per_serving=null;
    return json(out,200,h);
  }
  return json({error:'not found'},404,h);
}};
