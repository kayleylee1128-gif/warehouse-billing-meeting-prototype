export * from './legacy-monthly-fees.mjs';
import {buildMonth as oldBuild,addCents} from './legacy-monthly-fees.mjs';
import {calculateLabel} from './model.mjs';
export function buildMonth(month){return oldBuild(month).map(w=>{
 const charges=w.charges.map(c=>{const rate=c.itemRate??.1;return {...c,cents:Math.round(c.items*rate*100),styleRate:undefined,locationRate:undefined,difficulty:undefined,itemRate:rate,workComponents:[{rule:c.node==='pick'?'拣货件数':'打包件数',qty:c.items,unit:'件'}],quantityLabel:c.items+' 件',formula:c.items+' 件 × '+rate+' 元/件',matched:c.node==='pick'?'单件实重 0–不限kg':c.structure+' · 单件实重 0–不限kg'}});
 const types=[{type:'资质标签',rate:.08},{type:'本体标签',rate:.12},{type:'普通标签',rate:.05}];
 const labelRule={id:'label',labelRates:{rows:types.map(t=>({type:t.type,itemPrice:t.rate}))}};
 const people=['示例员工甲','示例员工乙','示例员工丙'],shapes=['单品','单品多件','多品'];
 for(const [p,person] of people.entries()){
  const pack=charges.find(c=>c.node==='pack'&&c.person===person&&c.structure===shapes[p]);
  for(const [i,t] of types.entries()){
   const id='LABEL-'+pack.id+'-'+(i+1),completedAt=pack.date+' 16:'+String(15+i*5).padStart(2,'0')+':00';
   const result=calculateLabel(labelRule,{items:pack.items,type:t.type});
   charges.push({id,node:'label',ruleId:'label-'+t.type,rule:'贴标费用',person,doc:id,date:pack.date,completedAt,qty:pack.items,unit:'件',styles:pack.styles,items:pack.items,itemRate:t.rate,orderType:pack.orderType,structure:pack.structure,labelType:t.type,orderNo:pack.orderNo,packingNo:pack.packingNo,packingTaskNo:pack.doc,quantityLabel:pack.items+' 件',workComponents:[{rule:'贴标件数',qty:pack.items,unit:'件'}],cents:Math.round(result.total*100),currency:w.currency,warehouse:w.id,version:1,versionDate:month+'-01',formula:pack.items+' 件 × '+t.rate.toFixed(2)+' 元/件',matched:t.type+' · '+t.rate.toFixed(2)+' 元/件',originals:pack.originals.map((r,j)=>({...r,id:'REC-'+id+'-'+j,task:id,packingTaskNo:pack.doc,labelType:t.type}))});
  }
 }
 return {...w,charges,cents:addCents(charges),nodeCount:new Set(charges.map(c=>c.node)).size,docCount:new Set(charges.map(c=>c.doc)).size};
})}
