// Optional browser console driver. Paste into the open page, then call step().
const actions=['#all','[data-filter="R02"]','[data-filter="R01"]','[data-filter="R05"]','#none','#all']
let index=0
function step(){
 const el=document.querySelector(actions[index])
 if(!el)throw Error('请将选择器改为待测作品的对应控件')
 el.click()
 const ids=Array.from(document.querySelectorAll('#table tbody tr[data-id]'),r=>r.dataset.id)
 index=(index+1)%actions.length
 return ids
}
