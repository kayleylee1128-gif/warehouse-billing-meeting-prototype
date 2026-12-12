export const taskNumberTitle=node=>node==='pick'?'拣货任务号':'打包任务号';
export function businessTaskNumber(node,record={},charge={}){if(node==='label')return record.packingTaskNo||charge.packingTaskNo||'—';if(node==='pack')return record.packingTaskNo||charge.packingTaskNo||record.task||'—';return record.pickingTaskNo||charge.pickingTaskNo||record.task||'—'}
