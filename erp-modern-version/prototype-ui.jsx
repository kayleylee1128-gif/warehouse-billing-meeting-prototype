import {ModernNav} from './modern-nav.jsx';
import React from'react';
import{C}from'./fees-model.mjs';
export function Nav({active='configuration'}){return <ModernNav active={active}/>}
export function Annotations({notes,offset,prefix,cat,setCat,selected,onSelect,onClose}){return <aside className="cfg-annotations"><div className="anhead"><strong>原型标注 <span>{notes.length}</span></strong><button aria-label="关闭标注抽屉" onClick={onClose}>×</button><p>点击条目定位页面中的对应区域</p></div><div className="anfilters">{['全部',...Object.keys(C)].map(k=><button key={k} style={cat===k?{background:C[k]||'#334155',color:'#fff'}:{}} onClick={()=>setCat(k)}>{k} {k==='全部'?notes.length:notes.filter(n=>n[2]===k).length}</button>)}</div><div className="anlist">{notes.map((n,i)=>(cat==='全部'||cat===n[2])&&<button key={n[0]} id={prefix+i} className={'anitem '+(i===selected?'sel':'')} style={{'--color':C[n[2]]}} onClick={()=>onSelect(i)}><div><b>{i+offset}</b><strong>{n[1]}</strong><span>{n[2]}</span></div><p>{n[3]}</p></button>)}</div></aside>}

