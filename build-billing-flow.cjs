const fs=require('fs');const out='docs/erp-piece-v1/billing-flow.html';
const box=(x,y,w,h,title,lines,color='#edf4ff')=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${color}" stroke="#d5e0ee"/><text x="${x+w/2}" y="${y+30}" text-anchor="middle" font-weight="600" fill="#233b5c">${title}</text>${lines.map((s,i)=>`<text x="${x+w/2}" y="${y+57+i*23}" text-anchor="middle" font-size="14" fill="#526780">${s}</text>`).join('')}</g>`;
const arrow=(d,label,x,y)=>`<path d="${d}" fill="none" stroke="#7c95b5" stroke-width="2" marker-end="url(#arrow)"/>${label?`<text x="${x}" y="${y}" fill="#526780" font-size="13">${label}</text>`:''}`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1010" role="img" aria-label="拣货、打包和统一出库贴标按件计费流程"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#7c95b5"/></marker></defs><g font-family="Microsoft YaHei,Arial,sans-serif" font-size="17">
${box(420,20,360,85,'仓库作业 / 订单',''.split('').concat('按实际需要执行拣货、打包及出库贴标'))}
${arrow('M600 105 V140 H200 V180')}${arrow('M600 140 V180')}${arrow('M760 230 H840','打包完成后',775,216)}
${box(40,180,320,100,'拣货任务完成',['取得单件实重、实际完成件数'])}
${box(440,180,320,100,'打包任务完成',['取得单件实重、件型、完成件数'])}
${box(840,180,320,100,'需要额外出库贴标？',['资质标签或本体标签，任一需要'])}
${arrow('M200 280 V330')}${arrow('M600 280 V330')}${arrow('M1000 280 V330','是',1010,308)}
${box(40,330,320,125,'匹配拣货配置',['按拣货完成时间取生效版本','按单件实重命中重量区间','取得该区间拣货每件单价'])}
${box(440,330,320,125,'匹配打包配置',['按打包完成时间取生效版本','在对应件型下匹配重量区间','取得该区间打包每件单价'])}
${box(840,330,320,125,'按标签类型分别生成任务',['需要资质标签 → 资质出库贴标任务','需要本体标签 → 本体出库贴标任务','两种都需要时，分别生成两个任务'])}
${arrow('M200 455 V610')}${arrow('M600 455 V610')}${arrow('M1000 455 V490')}
${box(840,490,320,95,'各出库贴标任务完成',['按完成时间取统一出库贴标单价','分别记录各任务完成商品件数'])}
${arrow('M1000 585 V610')}
${box(40,610,320,110,'计算拣货费用',['拣货完成件数','× 命中重量区间的每件单价'],'#f0f9f5')}
${box(440,610,320,110,'计算打包费用',['打包完成件数','× 命中重量区间的每件单价'],'#f0f9f5')}
${box(840,610,320,110,'分别计算出库贴标费用',['每个任务完成件数 × 统一每件单价','两个任务分别计费，再汇总'],'#f0f9f5')}
${arrow('M200 720 V770 H600 V810')}${arrow('M600 720 V810')}${arrow('M1000 720 V770 H600')}
${box(400,810,400,95,'归档并汇总仓库费用',['合计 = 拣货费用 + 打包费用 + 出库贴标费用','保留任务、人员、件数、单价及版本依据'],'#eaf2ff')}
<path d="M1160 230 H1180 V855 H800" fill="none" stroke="#9eafc3" stroke-width="1.6" stroke-dasharray="5 5" marker-end="url(#arrow)"/><text x="1120" y="790" font-size="13" text-anchor="end" fill="#6c7f96">无需出库贴标：不生成任务、不计出库贴标费</text>
<text x="600" y="955" text-anchor="middle" font-size="14" fill="#a46f28">缺少有效配置、完成件数或拣货/打包所需重量：进入计费异常，不按 0 元兜底；重复同步不得重复收费。</text>
</g></svg>`;
fs.writeFileSync(out,`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>仓库按件计费业务流程</title><style>body{margin:0;background:#f5f7fa;color:#25344a;font-family:"Microsoft YaHei",sans-serif}main{max-width:1200px;margin:24px auto;background:white;padding:30px;border-radius:12px}h1{font-size:25px;margin:0 0 10px}p{font-size:14px;color:#748399}svg{display:block;width:100%;height:auto}button{float:right;padding:9px 16px;border:1px solid #dbe3ee;background:white;color:#3568a8;border-radius:6px;cursor:pointer}@media print{body{background:white}main{padding:0;margin:0}button{display:none}@page{size:A3 portrait;margin:12mm}}</style><main><button onclick="print()">打印 / 另存 PDF</button><h1>仓库费用如何计算</h1><p>先匹配任务完成时生效的配置，再按实际完成件数计费。</p>${svg}</main></html>`);
