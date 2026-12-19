// No real charges. Sample hosts have a fixed sandbox tariff, verified by the server.
// Keep the local booking, the sandbox approval and the merchant's own POS separate.
const PJPay94=(()=>{
 const words={
  how:'결제 방법|Payment options|วิธีชำระเงิน|支払い方法|付款方式|付款方式|Cách thanh toán|Cómo pagar|Modes de paiement',
  total:'예시 합계|Sample total|ยอดรวมตัวอย่าง|合計例|示例总价|範例總價|Tổng mẫu|Total de ejemplo|Total indicatif',
  foreign:'해외 발급 카드|International card|บัตรที่ออกนอกเกาหลี|海外発行カード|境外发行的银行卡|海外發行的信用卡|Thẻ quốc tế|Tarjeta internacional|Carte internationale',
  test:'테스트 전용 · 실제 청구 없음|Test only · no charge|ทดสอบเท่านั้น ไม่มีการเรียกเก็บเงิน|テスト専用・請求なし|仅供测试，不会扣费|僅供測試，不會扣款|Chỉ thử nghiệm, không thu tiền|Solo prueba, sin cargos|Test uniquement, aucun débit',
  pg:'해외카드 테스트 결제|Test international card|ทดสอบชำระด้วยบัตรต่างประเทศ|海外カードでテスト決済|测试境外银行卡付款|測試海外信用卡付款|Thử thanh toán bằng thẻ quốc tế|Probar tarjeta internacional|Tester la carte internationale',
  ask:'현장에서 직원에게 보여 주세요.|Show this to staff on site.|แสดงให้พนักงานดูที่ร้าน|現地でスタッフにお見せください。|请向现场工作人员出示。|請向現場工作人員出示。|Đưa cho nhân viên tại chỗ xem.|Muéstraselo al personal.|Montrez ce message sur place.',
  question:'해외 발급 카드로 결제할 수 있나요?|Can I pay with a card issued outside Korea?|ใช้บัตรที่ออกนอกเกาหลีได้ไหม|海外発行のカードで支払えますか？|可以用境外发行的银行卡吗？|可以使用海外發行的信用卡嗎？|Tôi có thể dùng thẻ phát hành ngoài Hàn Quốc không?|¿Puedo pagar con una tarjeta extranjera?|Puis-je payer avec une carte étrangère ?',
  local:'제주 지역화폐 · 탐나는전|Jeju local currency · Tamnaneunjeon|เงินท้องถิ่นเชจู · Tamnaneunjeon|済州の地域通貨・タムナヌンジョン|济州当地货币 · Tamnaneunjeon|濟州當地貨幣 · Tamnaneunjeon|Tiền địa phương Jeju · Tamnaneunjeon|Moneda local · Tamnaneunjeon|Monnaie locale · Tamnaneunjeon',
  merchant:'탐나는전 가맹점인가요?|Do you accept Tamnaneunjeon?|รับ Tamnaneunjeon ไหม|タムナヌンジョン加盟店ですか？|这里可以使用 Tamnaneunjeon 吗？|這裡可以使用 Tamnaneunjeon 嗎？|Ở đây có nhận Tamnaneunjeon không?|¿Aceptan Tamnaneunjeon?|Acceptez-vous Tamnaneunjeon ?',
  ready:'온라인 결제 준비 중|Online payment unavailable|ยังชำระออนไลน์ไม่ได้|オンライン決済は準備中です|暂不支持在线支付|暫不支援線上付款|Chưa hỗ trợ thanh toán trực tuyến|Pago online no disponible|Paiement en ligne indisponible',
  done:'테스트 승인 완료 · 실제 청구 없음|Test approved · no charge|ทดสอบสำเร็จ ไม่มีการเรียกเก็บเงิน|テスト承認済み・請求なし|测试通过，未扣款|測試通過，未扣款|Đã duyệt thử, không thu tiền|Prueba aprobada, sin cargos|Test approuvé, aucun débit',
  check:'테스트 승인 확인 중…|Checking test payment…|กำลังตรวจสอบ…|テスト決済を確認中…|正在验证测试付款…|正在驗證測試付款…|Đang xác minh…|Verificando…|Vérification…',
  error:'테스트 승인이 확인되지 않았어요.|Test payment not verified.|ยืนยันผลการทดสอบไม่ได้|テスト決済を確認できませんでした。|无法验证测试付款。|無法驗證測試付款。|Chưa xác minh thanh toán thử.|No se pudo verificar el pago de prueba.|Paiement test non vérifié.',
  cancel:'테스트 결제를 중단했어요.|Test checkout stopped.|หยุดการทดสอบแล้ว|テスト決済を中止しました。|测试付款已停止。|測試付款已停止。|Đã dừng thử thanh toán.|Prueba cancelada.|Test interrompu.'
 };
 const w=(i,key)=>words[key].split('|')[i];
 const prices=[10000,12000,5000];
 const names=['Tangerine picking','Haenyeo story room','Tangerine postcard craft'];
 const language=i=>['KO','EN','EN','JA','ZH','ZH','EN','EN','EN'][i];
 const isDemo=b=>Number.isInteger(b?.i)&&b.i>=0&&b.i<prices.length;
 const eligible=(b,guest,category)=>b?.st==='ok'&&b.guest===guest&&Number.isInteger(b.n)&&b.n>0&&b.n<=100&&
  (isDemo(b)||['스포츠레저','해양레저','공방체험','로컬체험'].includes(category));
 const same=(b,info)=>!!b&&b.id===info.id&&b.i===info.item&&b.n===info.qty&&b.d===info.day&&b.at===info.at;
 const validQuote=(b,r)=>isDemo(b)&&r?.amount===prices[b.i]*b.n&&r.currency==='KRW'&&/^pj_test_[a-f0-9-]{36}$/.test(r.orderId);
 const pending='pj-test-checkout94';
 const refKey=b=>'pj-test-ref94:'+b.id;
 function request(api,pass,data){
  return fetch(api.replace(/\/harubang$/,'/jeju-activity-pay-test'),{method:'POST',headers:{Authorization:'Bearer '+pass,'Content-Type':'application/json'},
   body:JSON.stringify(data),signal:AbortSignal.timeout(20000)}).then(r=>{if(!r.ok)throw Error('unverified');return r.json()})
 }
 function options(b,i,order,base){
  const url=new URL('./return94.html',base).href;
  return {method:'CARD',amount:{currency:'KRW',value:order.amount},orderId:order.orderId,orderName:'[TEST] '+names[b.i]+' x '+b.n,
   successUrl:url+'?result=ok',failUrl:url+'?result=fail',card:{useInternationalCardOnly:true,language:language(i)}}
 }
 let sdk;
 function load(){
  if(!sdk)sdk=new Promise((resolve,reject)=>{
   const el=document.createElement('script');el.src='https://js.tosspayments.com/v2/standard';
   const timer=setTimeout(reject,11000);
   el.onload=()=>{clearTimeout(timer);resolve(window.TossPayments)};
   el.onerror=()=>{clearTimeout(timer);reject(Error('sdk'))};document.head.append(el)
  }).catch(e=>{sdk=null;throw e});
  return sdk
 }
 function panel({i,close,title}){
  const el=document.createElement('dialog');el.className='payDialog94';el.setAttribute('aria-label',w(i,'how'));
  el.innerHTML='<button type="button" class="exit94" autofocus>×</button><h2></h2><h3></h3><div class="amount94"></div><div role="status" aria-live="polite"></div>';
  el.querySelector('.exit94').setAttribute('aria-label',close);
  el.querySelector('.exit94').onclick=()=>el.close();
  el.querySelector('h2').textContent=w(i,'how');
  el.querySelector('h3').textContent=title;
  el.onclose=()=>el.remove();document.body.append(el);el.showModal();return el
 }
 async function open(b,ctx){
  const {i,read,send}=ctx,t=k=>w(i,k);
  if(!read(b.id))return;
  const el=panel(ctx),msg=el.querySelector('[role=status]');
  const demo=isDemo(b)&&ctx.unit===prices[b.i];
  const body=document.createElement('section');
  body.innerHTML='<h4>'+t('ask')+'</h4>'+['question','merchant'].map((k,j)=>
    '<article><small>'+t(j?'local':'foreign')+'</small><strong lang="ko">'+w(0,k)+'</strong>'+(i?'<p>'+t(k)+'</p>':'')+'</article>').join('');
  el.append(body);
  if(!demo)return;
  const amount=prices[b.i]*b.n;
  el.querySelector('.amount94').textContent=t('total')+' · '+b.n+' × ₩'+prices[b.i].toLocaleString('en-US')+' = ₩'+amount.toLocaleString('en-US');
  msg.textContent=t('ready');
  let methods;
  try{methods=await send({action:'methods'})}catch{return}
  if(!el.open||!methods?.test||methods.international!==true)return;
  msg.textContent=t('test');
  const pg=document.createElement('button');pg.className='do94';pg.type='button';pg.textContent=t('pg');
  body.before(pg);
  pg.onclick=async()=>{
   if(pg.disabled)return;
   pg.disabled=true;msg.textContent=t('check');
   try{
    const ref=localStorage.getItem(refKey(b))||crypto.randomUUID();
    localStorage.setItem(refKey(b),ref);
    const state={ref,id:b.id,qty:b.n,item:b.i,day:b.d,at:b.at,amount};
    const order=await send({action:'prepare',ref,qty:b.n,item:b.i,amount});
    if(!validQuote(b,order)||!same(read(b.id),state))throw Error('stale');
    if(order.state==='approved'){msg.textContent=t('done');pg.remove();return}
    if(order.state!=='ready'||!/^test_ck_[a-zA-Z0-9]+$/.test(order.clientKey))throw Error('pending');
    const Toss=await load();
    if(!el.open||!same(read(b.id),state))return;
    sessionStorage.setItem(pending,JSON.stringify({...state,orderId:order.orderId}));
    const payment=Toss(order.clientKey).payment({customerKey:Toss.ANONYMOUS});
    await payment.requestPayment(options(b,i,order,location.href))
   }catch(e){
    pg.disabled=false;msg.textContent=t(e?.code==='PAY_PROCESS_CANCELED'?'cancel':'error')
   }
  }
 }
 function verify(b,state,back,ref){
  return same(b,state)&&state.ref===ref&&back?.result==='ok'&&state.orderId===back.orderId&&String(state.amount)===back.amount&&
   validQuote(b,{amount:state.amount,currency:'KRW',orderId:back.orderId})&&/^[A-Za-z0-9_-]{8,200}$/.test(back.paymentKey)
 }
 async function resume(ctx){
  let state,back;
  try{state=JSON.parse(sessionStorage.getItem(pending));back=JSON.parse(sessionStorage.getItem('pj-test-return94'))}catch{return}
  if(!state||!back)return;
  const i=ctx.i,b=ctx.read(state.id),t=k=>w(i,k);
  const el=panel({...ctx,title:b?ctx.titleOf(b):t('test')}),msg=el.querySelector('[role=status]');
  if(back.result==='fail'){
   sessionStorage.removeItem('pj-test-return94');sessionStorage.removeItem(pending);msg.textContent=t('cancel');return
  }
  if(!b||!verify(b,state,back,localStorage.getItem(refKey(b)))){msg.textContent=t('error');sessionStorage.removeItem('pj-test-return94');return}
  const run=async()=>{
   msg.textContent=t('check');
   try{
    const result=await ctx.send({action:'confirm',ref:state.ref,orderId:state.orderId,amount:state.amount,paymentKey:back.paymentKey});
    if(!validQuote(b,result)||result.orderId!==state.orderId||result.state!=='approved'||!same(ctx.read(b.id),state))throw Error('unverified');
    sessionStorage.removeItem('pj-test-return94');sessionStorage.removeItem(pending);msg.textContent=t('done')
   }catch{
    msg.textContent=t('error');
    const retry=document.createElement('button');retry.type='button';retry.textContent=ctx.retry;
    retry.onclick=()=>{retry.remove();run()};el.append(retry)
   }
  };
  await run()
 }
 return {eligible,request,open,resume,options,verify,w,validQuote,isDemo}
})();
