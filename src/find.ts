export const normal=(s:string)=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('æ','ae').replaceAll('ø','o').replace(/[‘’']/g,'').replace(/[^\p{L}\d]+/gu,' ').trim()
