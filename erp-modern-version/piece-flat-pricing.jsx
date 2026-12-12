import React,{useState} from'react';
import{closeRanges,splitRange,setBoundary,weightGroups}from'./continuous-ranges.mjs';
import{Button,InputNumber,Table,Modal}from'antd';
import{newPieceRow,orderShapes,completePackRows}from'./model.mjs';
export function PiecePricing({value,packing,readonly,onChange,mark}){
 const original=packing?completePackRows(value?.rows):value?.rows||[],rows=readonly?original:closeRanges(original),shapes=packing?orderShapes:[undefined];
 const[split,SPLIT]=useState(null),[boundary,BOUND]=useState(null),[error,ERR]=useState('');
 const update=(i,p)=>onChange({rows:rows.map((r,j)=>j===i?{...r,...p}:r)});
 const remove=(indices,title)=>Modal.confirm({title,okText:'删除',cancelText:'取消',onOk:()=>onChange({rows:closeRanges(rows.filter((_,i)=>!indices.includes(i)))})});
 const rawData=shapes.flatMap(shape=>{const group=rows.map((r,i)=>({r,i})).filter(x=>!packing||x.r.shape===shape);if(packing)group.sort((a,b)=>rows.findIndex(r=>r.shape===shape&&r.weightId===a.r.weightId)-rows.findIndex(r=>r.shape===shape&&r.weightId===b.r.weightId));return [...group.map((x,j)=>({...x,key:x.i,shape,group,span:j===0?group.length+(readonly?0:1):0})),...(!readonly?[{key:'add-'+shape,add:true,shape,group,span:0}]:[])]});
 const data=rawData.map(x=>{if(x.add||!packing||x.shape==='单品')return x;const weightGroup=x.group.filter(y=>y.r.weightId===x.r.weightId);return {...x,weightGroup,weightSpan:weightGroup[0].i===x.i?weightGroup.length:0}});
 const updateWeight=(x,max)=>onChange({rows:setBoundary(rows,x.i,max)});
 const addRange=x=>{SPLIT({shape:x.shape,quantity:false});BOUND(null);ERR('')};
 const addQuantity=x=>{SPLIT({shape:x.shape,weightId:x.r.weightId,quantity:true});BOUND(null);ERR('')};
 const finishSplit=()=>{try{onChange({rows:splitRange(rows,{...split,boundary,id:'weight-'+Date.now()+'-'+Math.random().toString(36).slice(2)})});SPLIT(null)}catch(e){ERR(e.message)}};
 const lastWeight=x=>weightGroups(rows,x.shape).at(-1).indices.includes(x.i);
 const lastQuantity=x=>x.weightGroup?.at(-1).i===x.i;
 const scope=x=>(x.shape||'拣货');
 const addControl=x=>x.shape===shapes[0]?mark('pieceAdd',<Button className="piece-inline-add" type="link" onClick={()=>addRange(x)}>＋ 添加{packing?x.shape:''}重量范围</Button>):<Button className="piece-inline-add" type="link" onClick={()=>addRange(x)}>＋ 添加{packing?x.shape:''}重量范围</Button>;
 return <div className="piece-editor piece-flat">{mark('pieceRows',<Table rowKey="key" pagination={false} size="small" scroll={{x:packing?820:540}} rowClassName={x=>x.add?"modern-weight-add":x.weightSpan>0?"modern-weight-start":""} dataSource={data} columns={[
 ...(packing?[{title:'订单件型',width:102,onCell:x=>({rowSpan:x.span}),render:(_,x)=><div className="piece-shape-cell"><b>{x.shape}</b></div>}]:[]),
 {title:'单件实重（kg）',width:280,onCell:x=>x.add?{colSpan:(readonly?2:3)+(packing?1:0)}:{rowSpan:x.weightSpan??1},render:(_,x)=>x.add?<div style={{display:"flex",gap:16,flexWrap:"wrap"}}>{addControl(x)}</div>:<div><div className="piece-weight-range"><InputNumber aria-label={scope(x)+'实重下限'+x.i} readOnly min={0} precision={3} value={x.r.min} style={{width:82}}/><span>＜ 实重 ≤</span><InputNumber aria-label={scope(x)+'实重上限'+x.i} disabled={readonly} readOnly={lastWeight(x)} min={0} precision={3} placeholder="不限" value={x.r.max} onChange={max=>updateWeight(x,max)} style={{width:82}}/></div>{!readonly&&x.weightGroup&&<Button type="link" style={{paddingLeft:0,marginTop:10}} onClick={()=>addQuantity(x)}>＋ 添加件量范围</Button>}</div>},
 ...(packing?[{title:'件量范围（件）',width:160,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&(x.shape==='单品'?'—':<div style={{display:'flex',gap:8,alignItems:'center'}}><InputNumber aria-label={x.shape+'件量下限'+x.i} readOnly min={1} precision={0} value={x.r.qtyMin??1} style={{width:70}}/><span>～</span><InputNumber aria-label={x.shape+'件量上限'+x.i} disabled={readonly} readOnly={lastQuantity(x)} min={1} precision={0} placeholder="不限" value={x.r.qtyMax} style={{width:70}} onChange={qtyMax=>onChange({rows:setBoundary(rows,x.i,qtyMax,true)})}/></div>)}]:[]),
 {title:'每件单价（元/件）',width:200,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&<InputNumber aria-label={scope(x)+'每件单价'+x.i} disabled={readonly} min={0} precision={4} placeholder="请输入" value={x.r.itemPrice} onChange={itemPrice=>update(x.i,{itemPrice})} style={{width:112}}/>},
 ...(!readonly?[{title:'操作',width:76,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&<Button type="text" danger disabled={x.group.length===1} onClick={()=>remove([x.i],'删除该价格条件？')}>删除</Button>}]:[])
 ]}/>) }<Modal title={split?.quantity?'添加件量范围':'添加重量范围'} open={!!split} onCancel={()=>SPLIT(null)} onOk={finishSplit} okText="添加" cancelText="取消"><div style={{padding:'16px 0'}}><label style={{display:'block',marginBottom:12}}>{split?.quantity?'当前档结束件量':'当前档结束重量（kg）'}</label><InputNumber aria-label="区间分界值" autoFocus min={split?.quantity?1:0} precision={split?.quantity?0:3} value={boundary} onChange={v=>{BOUND(v);ERR('')}} placeholder="请输入分界值" style={{width:'100%'}}/>{error&&<p role="alert" style={{color:'#d44d56',marginBottom:0}}>{error}</p>}</div></Modal></div>
}
