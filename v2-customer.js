/* BOHO V2 customer additions: no changes to legacy checkout or LELE20. */
(()=>{'use strict';
 const holder=document.createElement('div');
 holder.style.cssText='position:fixed;z-index:700;right:12px;bottom:79px;display:flex;flex-direction:column;gap:6px;max-width:165px';
 const button=document.createElement('a');button.textContent='🔔 Track order';button.style.cssText='display:none;background:#fff9ee;color:#65391d;border:1px solid #a6794e;padding:9px;border-radius:22px;text-decoration:none;font:600 13px system-ui;text-align:center;box-shadow:0 3px 12px #0002';
 const help=document.createElement('a');help.textContent='🛎 Call waiter';help.style.cssText=button.style.cssText;help.style.display='block';
 const params=new URLSearchParams(location.search),table=params.get('table')||'';
 help.href='./track.html'+(table?'?table='+encodeURIComponent(table):'');holder.append(button,help);document.body.append(holder);
 const paymentPanel=document.getElementById('paymentPanel'),inline=document.createElement('p');
 inline.style.cssText='font:600 14px system-ui;margin:12px 0';
 if(paymentPanel)paymentPanel.append(inline);
 function refresh(){
  let data;try{data=JSON.parse(localStorage.getItem('boho-payment')||'null')}catch{}
  if(data?.token&&data?.checkout?.order?.order_number)localStorage.setItem('boho-last-order-token',data.token);
  const token=data?.token&&data?.checkout?data.token:localStorage.getItem('boho-last-order-token');
  if(token){const link='./track.html?token='+encodeURIComponent(token);button.href=link;button.style.display='block';
   if(paymentPanel&&data?.checkout){inline.replaceChildren();const a=document.createElement('a');a.href=link;a.textContent='View order confirmation, estimated ready time and waiter requests';inline.append(a)}
  }
  if(!table){const input=document.getElementById('tableNo');const t=input?.value?.trim();if(t)help.href='./track.html?table='+encodeURIComponent(t)}
 }
 refresh();setInterval(refresh,1250);
})();