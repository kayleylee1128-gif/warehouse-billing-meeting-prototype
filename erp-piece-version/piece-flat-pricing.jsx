import React from'react';
import{Button,InputNumber,Table,Dropdown,Modal}from'antd';
import{newPieceRow,orderShapes}from'./model.mjs';
export function PiecePricing({value,packing,readonly,onChange,mark}){
 const rows=value?.rows||[],shapes=packing?[...new Set(rows.map(r=>r.shape))]:[undefined];
 const update=(i,p)=>onChange({rows:rows.map((r,j)=>j===i?{...r,...p}:r)});
 const remove=(indices,title)=>Modal.confirm({title,okText:'删除',cancelText:'取消',onOk:()=>onChange({rows:rows.filter((_,i)=>!indices.includes(i))})});
 const data=shapes.flatMap(shape=>{const group=rows.map((r,i)=>({r,i})).filter(x=>!packing||x.r.shape===shape);return [...group.map((x,j)=>({...x,key:x.i,shape,group,span:j===0?group.length+(readonly?0:1):0})),...(!readonly?[{key:'add-'+shape,add:true,shape,group,span:0}]:[])]});
 const addRange=x=>onChange({rows:[...rows,{...newPieceRow(x.shape),min:x.group.at(-1)?.r.max??0}]});
 const scope=x=>(x.shape||'拣货');
 const addControl=x=>x.shape===shapes[0]?mark('pieceAdd',<Button className="piece-inline-add" type="link" onClick={()=>addRange(x)}>＋ 添加{packing?x.shape:''}重量范围</Button>):<Button className="piece-inline-add" type="link" onClick={()=>addRange(x)}>＋ 添加{packing?x.shape:''}重量范围</Button>;
 return <div className="piece-editor piece-flat">{mark('pieceRows',<Table rowKey="key" pagination={false} size="small" dataSource={data} columns={[
 ...(packing?[{title:'订单件型',width:140,onCell:x=>({rowSpan:x.span}),render:(_,x)=><div className="piece-shape-cell"><b>{x.shape}</b>{!readonly&&<Button size="small" type="text" danger disabled={shapes.length===1} onClick={()=>remove(x.group.map(y=>y.i),'删除'+x.shape+'件型及其全部范围？')}>删除件型</Button>}</div>}]:[]),
 {title:'单件实重（kg）',width:360,onCell:x=>x.add?{colSpan:readonly?2:3}:{},render:(_,x)=>x.add?addControl(x):<div className="piece-weight-range"><InputNumber aria-label={scope(x)+'实重下限'+x.i} disabled={readonly} min={0} precision={3} value={x.r.min} onChange={min=>update(x.i,{min})} style={{width:100}}/><span>＜ 实重 ≤</span><InputNumber aria-label={scope(x)+'实重上限'+x.i} disabled={readonly} min={0} precision={3} placeholder="不限" value={x.r.max} onChange={max=>update(x.i,{max})} style={{width:100}}/></div>},
 {title:'每件单价（元/件）',width:200,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&<InputNumber aria-label={scope(x)+'每件单价'+x.i} disabled={readonly} min={0} precision={4} placeholder="请输入" value={x.r.itemPrice} onChange={itemPrice=>update(x.i,{itemPrice})} style={{width:140}}/>},
 ...(!readonly?[{title:'操作',width:90,onCell:x=>x.add?{colSpan:0}:{},render:(_,x)=>!x.add&&<Button type="text" danger disabled={x.group.length===1} onClick={()=>remove([x.i],'删除此重量范围？')}>删除</Button>}]:[])
 ]}/>)}{!readonly&&<div className="piece-flat-toolbar">{packing&&<Dropdown disabled={shapes.length===3} menu={{items:orderShapes.filter(s=>!shapes.includes(s)).map(s=>({key:s,label:s})),onClick:({key})=>onChange({rows:[...rows,newPieceRow(key)]})}}><Button>＋ 添加件型</Button></Dropdown>}</div>}</div>
}
