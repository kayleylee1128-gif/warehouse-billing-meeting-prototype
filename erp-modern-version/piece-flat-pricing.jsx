import React from'react';
import{Button,InputNumber,Table,Modal}from'antd';
import{newPieceRow,orderShapes,completePackRows}from'./model.mjs';
export function PiecePricing({value,packing,readonly,onChange,mark}){
 const rows=packing?completePackRows(value?.rows):value?.rows||[],shapes=packing?orderShapes:[undefined];
 const update=(i,p)=>onChange({rows:rows.map((r,j)=>j===i?{...r,...p}:r)});
 const remove=(indices,title)=>Modal.confirm({title,okText:'删除',cancelText:'取消',onOk:()=>onChange({rows:rows.filter((_,i)=>!indices.includes(i))})});
 const rawData=shapes.flatMap(shape=>{const group=rows.map((r,i)=>({r,i})).filter(x=>!packing||x.r.shape===shape);if(packing)group.sort((a,b)=>rows.findIndex(r=>r.shape===shape&&r.weightId===a.r.weightId)-rows.findIndex(r=>r.shape===shape&&r.weightId===b.r.weightId));return [...group.map((x,j)=>({...x,key:x.i,shape,group,span:j===0?group.length+(readonly?0:1):0})),...(!readonly?[{key:'add-'+shape,add:true,shape,group,span:0}]:[])]});
 const data=rawData.map(x=>{if(x.add||!packing||x.shape==='单品')return x;const weightGroup=x.group.filter(y=>y.r.weightId===x.r.weightId);return {...x,weightGroup,weightSpan:weightGroup[0].i===x.i?weightGroup.length:0}});
 const updateWeight=(x,p)=>onChange({rows:rows.map((r,i)=>(x.weightGroup||[x]).some(y=>y.i===i)?{...r,...p}:r)});
 const addRange=x=>onChange({rows:[...rows,{...newPieceRow(x.shape),weightId:"weight-"+Date.now()+"-"+Math.random().toString(36).slice(2),min:x.group.at(-1)?.r.max??0}]});
 const addQuantity=x=>{const last=x.weightGroup.at(-1).r;onChange({rows:[...rows,{...newPieceRow(x.shape),weightId:x.r.weightId,min:x.r.min,max:x.r.max,qtyMin:last.qtyMax!=null?last.qtyMax+1:2,qtyMax:null}]})};
 const scope=x=>(x.shape||'拣货');
 const addControl=x=>x.shape===shapes[0]?mark('pieceAdd',<Button className="piece-inline-add" type="link" onClick={()=>addRange(x)}>＋ 添加{packing?x.shape:''}重量范围</Button>):<Button className="piece-inline-add" type="link" onClick={()=>addRange(x)}>＋ 添加{packing?x.shape:''}重量范围</Button>;
 return <div className="piece-editor piece-flat">{mark('pieceRows',<Table rowKey="key" pagination={false} size="small" scroll={{x:packing?820:540}} rowClassName={x=>x.add?"modern-weight-add":x.weightSpan>0?"modern-weight-start":""} dataSource={data} columns={[
 ...(packing?[{title:'订单件型',width:102,onCell:x=>({rowSpan:x.span}),render:(_,x)=><div className="piece-shape-cell"><b>{x.shape}</b></div>}]:[]),
 {title:'单件实重（kg）',width:280,onCell:x=>x.add?{colSpan:(readonly?2:3)+(packing?1:0)}:{rowSpan:x.weightSpan??1},render:(_,x)=>x.add?<div style={{display:"flex",gap:16,flexWrap:"wrap"}}>{addControl(x)}</div>:<div><div className="piece-weight-range"><InputNumber aria-label={scope(x)+'实重下限'+x.i} disabled={readonly} min={0} precision={3} value={x.r.min} onChange={min=>updateWeight(x,{min})} style={{width:82}}/><span>＜ 实重 ≤</span><InputNumber aria-label={scope(x)+'实重上限'+x.i} disabled={readonly} min={0} precision={3} placeholder="不限" value={x.r.max} onChange={max=>updateWeight(x,{max})} style={{width:82}}/></div>{!readonly&&x.weightGroup&&<Button type="link" style={{paddingLeft:0,marginTop:10}} onClick={()=>addQuantity(x)}>＋ 添加件量范围</Button>}</div>},
 ...(packing?[{title:'件量范围（件）',width:160,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&(x.shape==='单品'?'—':<div style={{display:'flex',gap:8,alignItems:'center'}}><InputNumber aria-label={x.shape+'件量下限'+x.i} disabled={readonly} min={x.shape==='多品'?2:2} precision={0} value={x.r.qtyMin??2} style={{width:70}} onChange={qtyMin=>update(x.i,{qtyMin})}/><span>～</span><InputNumber aria-label={x.shape+'件量上限'+x.i} disabled={readonly} min={2} precision={0} placeholder="不限" value={x.r.qtyMax} style={{width:70}} onChange={qtyMax=>update(x.i,{qtyMax})}/></div>)}]:[]),
 {title:'每件单价（元/件）',width:200,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&<InputNumber aria-label={scope(x)+'每件单价'+x.i} disabled={readonly} min={0} precision={4} placeholder="请输入" value={x.r.itemPrice} onChange={itemPrice=>update(x.i,{itemPrice})} style={{width:112}}/>},
 ...(!readonly?[{title:'操作',width:76,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&<Button type="text" danger disabled={x.group.length===1} onClick={()=>remove([x.i],'删除该价格条件？')}>删除</Button>}]:[])
 ]}/>)}</div>
}
