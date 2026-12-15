export const parseDocumentNumbers=value=>[...new Set(String(value||'').split(/[\s,，;；]+/u).map(x=>x.trim()).filter(Boolean))];
export const inSelection=(values,value)=>!values.length||values.includes(value);
export function matchesDocumentNumbers(charge,numbers){if(!numbers.length)return true;const candidates=[charge.doc,charge.orderNo,charge.packingNo,charge.packingTaskNo,...(charge.originals||[]).flatMap(r=>[r.task,r.pickingTaskNo,r.packingTaskNo])].filter(Boolean);return numbers.length===1?candidates.some(x=>String(x).includes(numbers[0])):numbers.some(n=>candidates.includes(n))}
