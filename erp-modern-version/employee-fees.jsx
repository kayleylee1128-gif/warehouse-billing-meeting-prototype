import React,{useState}from'react';
import{Button,Table,Select}from'antd';
import{csv,downloadCsv}from'./fee-export.mjs';
export{packingRecords}from'./packing-data.mjs';
function EmployeeFees({charges,warehouse,month,packing=false,labeling=false}){
 const typed=packing||labeling;
 const[shape,S]=useState('全部');
 const filtered=charges.filter(c=>shape==='全部'||(labeling?c.labelType===shape:packing?c.structure===shape:true));
 const map=new Map();for(const c of filtered){const key=[c.person,...(labeling?[c.labelType]:packing?[c.structure]:[])].join('|');if(!map.has(key))map.set(key,{id:key,person:c.person,number:String(20045+['示例员工甲','示例员工乙','示例员工丙'].indexOf(c.person)),type:c.orderType,structure:c.structure,labelType:c.labelType,list:[]});map.get(key).list.push(c)}
 const rows=[...map.values()].sort((a,b)=>a.person.localeCompare(b.person)).map(g=>({...g,orders:new Set(g.list.map(c=>c.doc)).size,locations:g.list.reduce((n,c)=>n+(c.locations||0),0),styles:g.list.reduce((n,c)=>n+(c.styles||0),0),items:g.list.reduce((n,c)=>n+(c.items||0),0),cents:g.list.reduce((n,c)=>n+c.cents,0)}));
 const fields=['员工','工号',...(labeling?['标签类型']:packing?['订单件型']:[]),'订单数','计费件数','费用'];
 const values=r=>[r.person,r.number,...(labeling?[r.labelType]:packing?[r.structure]:[]),r.orders,r.items,(r.cents/100).toFixed(2)];const name=labeling?'贴标':packing?'打包':'拣货';
 return <><div className="fees-table-head"><h2>{name} · 员工费用明细</h2>{typed&&<><Select aria-label={labeling?'明细标签类型':'明细订单件型'} value={shape} onChange={S} options={(labeling?['全部','资质标签','本体标签','普通标签']:['全部','单品','单品多件','多品']).map(value=>({value,label:value}))} style={{width:140}}/></>}<Button disabled={!rows.length} onClick={()=>downloadCsv(warehouse.name+'_'+month+'_'+name+'员工费用明细.csv',csv(fields,rows.map(values)))}>导出明细</Button></div>
 <Table size="small" rowKey="id" pagination={false} scroll={{x:typed?1000:850}} dataSource={rows} columns={[{title:'员工',dataIndex:'person',width:120},{title:'工号',dataIndex:'number',width:90},...(labeling?[{title:'标签类型',dataIndex:'labelType',width:130}]:packing?[{title:'订单件型',dataIndex:'structure',width:110}]:[]),{title:'订单数',dataIndex:'orders',align:'right'},{title:'计费件数',dataIndex:'items',align:'right'},{title:'费用',align:'right',render:(_,r)=>'¥'+(r.cents/100).toFixed(2)}]}/></>
}
export function PickingWorkload(props){return <EmployeeFees {...props}/>}
export function PackingWorkload(props){return <EmployeeFees {...props} packing/>}

export function LabelingWorkload(props){return <EmployeeFees {...props} labeling/>}
