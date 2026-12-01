import React,{useState}from'react';
import{Button,Table,Select}from'antd';
import{csv,downloadCsv}from'./fee-export.mjs';
import{orderTypes}from'./model.mjs';
export{packingRecords}from'./packing-data.mjs';
function EmployeeFees({charges,warehouse,month,packing=false,onViewDocuments}){
 const[type,T]=useState('全部'),[shape,S]=useState('全部');
 const filtered=charges.filter(c=>(!packing||type==='全部'||c.orderType===type)&&(!packing||shape==='全部'||c.structure===shape));
 const map=new Map();for(const c of filtered){const key=[c.person,...(packing?[c.orderType,c.structure]:[])].join('|');if(!map.has(key))map.set(key,{id:key,person:c.person,number:String(20045+['示例员工甲','示例员工乙','示例员工丙'].indexOf(c.person)),type:c.orderType,structure:c.structure,list:[]});map.get(key).list.push(c)}
 const rows=[...map.values()].sort((a,b)=>a.person.localeCompare(b.person)).map(g=>({...g,orders:new Set(g.list.map(c=>c.doc)).size,locations:g.list.reduce((n,c)=>n+(c.locations||0),0),styles:g.list.reduce((n,c)=>n+(c.styles||0),0),items:g.list.reduce((n,c)=>n+(c.items||0),0),cents:g.list.reduce((n,c)=>n+c.cents,0)}));
 const fields=['员工','工号',...(packing?['订单类型','订单件型']:[]),'订单数',...(!packing?['库位数']:[]),'SKU款数','SKU件数','费用'];
 const values=r=>[r.person,r.number,...(packing?[r.type,r.structure]:[]),r.orders,...(!packing?[r.locations]:[]),r.styles,r.items,(r.cents/100).toFixed(2)];const name=packing?'打包':'拣货';
 return <><div className="fees-table-head"><h2>{name} · 员工费用明细</h2>{packing&&<><Select aria-label="明细订单类型" value={type} onChange={T} options={['全部',...orderTypes].map(value=>({value,label:value}))} style={{width:160}}/><Select aria-label="明细订单件型" value={shape} onChange={S} options={['全部','单品','单品多件','多品'].map(value=>({value,label:value}))} style={{width:140}}/></>}<Button disabled={!rows.length} onClick={()=>downloadCsv(warehouse.name+'_'+month+'_'+name+'员工费用明细.csv',csv(fields,rows.map(values)))}>导出明细</Button></div>
 <Table size="small" rowKey="id" pagination={false} scroll={{x:packing?1100:950}} dataSource={rows} columns={[{title:'员工',dataIndex:'person',width:120},{title:'工号',dataIndex:'number',width:90},...(packing?[{title:'订单类型',dataIndex:'type',width:145},{title:'订单件型',dataIndex:'structure',width:110}]:[]),{title:'订单数',dataIndex:'orders',align:'right'},...(!packing?[{title:'库位数',dataIndex:'locations',align:'right'}]:[]),{title:'SKU款数',dataIndex:'styles',align:'right'},{title:'SKU件数',dataIndex:'items',align:'right'},{title:'费用',align:'right',render:(_,r)=>'¥'+(r.cents/100).toFixed(2)},...(onViewDocuments?[{title:'操作',width:110,fixed:'right',render:(_,r)=><Button type="link" onClick={()=>onViewDocuments({node:packing?'pack':'pick',person:r.person,...(packing?{orderType:r.type,structure:r.structure}:{})})}>查看单据</Button>}]:[])]}/></>
}
export function PickingWorkload(props){return <EmployeeFees {...props}/>}
export function PackingWorkload(props){return <EmployeeFees {...props} packing/>}
