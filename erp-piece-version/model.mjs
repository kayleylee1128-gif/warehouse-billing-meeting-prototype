export * from './legacy-model.mjs';
import * as old from './legacy-model.mjs';
export const orderShapes=['单品','单品多件','多品'];
export const orderShape=(styles,items)=>styles===1?(items===1?'单品':'单品多件'):'多品';
export const newPieceRow=shape=>({shape,min:0,max:null,itemPrice:null});
export function directRule(rule){return {...old.directRule(rule),pieceRates:rule.pieceRates||{rows:[newPieceRow(rule.id==='pack'?'单品':undefined)]}}}
export const fresh=id=>directRule(old.fresh(id));
export const initial=()=>old.initial().map(w=>({...w,versions:[]}));
export const directData=data=>data.map(w=>({...w,versions:w.versions.map(v=>({...v,rules:v.rules.map(directRule)}))}));
const nonnegative=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
export function validate(rule){if(!['pick','pack'].includes(rule.id))return old.validate(rule);const rows=rule.pieceRates?.rows||[];if(!rows.length)return '至少保留一条范围';for(let i=0;i<rows.length;i++){const r=rows[i];if(rule.id==='pack'&&!orderShapes.includes(r.shape))return '请选择订单件型';if(!nonnegative(r.min)||(r.max!=null&&(!nonnegative(r.max)||r.max<=r.min)))return '第'+(i+1)+'行实重范围无效';if(!nonnegative(r.itemPrice)||Math.abs(r.itemPrice*10000-Math.round(r.itemPrice*10000))>1e-6)return '第'+(i+1)+'行每件单价必填、非负且最多4位小数';for(let j=0;j<i;j++){const x=rows[j];if((rule.id==='pick'||x.shape===r.shape)&&Math.max(x.min,r.min)<Math.min(x.max??Infinity,r.max??Infinity))return '第'+(j+1)+'行与第'+(i+1)+'行实重范围重叠'}}return ''}
export function calculatePiece(rule,{weight,items,styles}={}){const err=validate(rule);if(err)throw Error(err);if(!Number.isFinite(weight)||weight<=0||!Number.isInteger(items)||items<1)throw Error('缺少有效单件实重或件数');if(rule.id==='pack'&&(!Number.isInteger(styles)||styles<1||styles>items))throw Error('订单件型数据无效');const shape=rule.id==='pack'?orderShape(styles,items):undefined;const row=rule.pieceRates.rows.find(r=>(!shape||r.shape===shape)&&weight>r.min&&(r.max==null||weight<=r.max));if(!row)throw Error('未命中收费范围');return {total:+(items*row.itemPrice).toFixed(2),itemRate:row.itemPrice,shape}}
export const calculatePack=(r,{styles,items,attributes={}})=>({...calculatePiece(r,{styles,items,weight:attributes['单内商品最大实重']}),styleAmount:0});
