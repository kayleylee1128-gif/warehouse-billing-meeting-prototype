// The prototype session supplies function permissions; production uses the authenticated permission service.
export function feePermissions(session){return {viewDocuments:session?.viewDocuments===undefined?true:session.viewDocuments===true}}
export function readFeePermissions(storage){try{return feePermissions(JSON.parse(storage.getItem('warehouse-fee-permissions')||'{}'))}catch{return {viewDocuments:false}}}
