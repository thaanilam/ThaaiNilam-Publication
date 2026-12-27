const cart = [];
const cartItems = document.getElementById("cartItems");
function drawCart(){
  if(!cartItems) return;
  cartItems.innerHTML = "";
  if(cart.length === 0){ const li=document.createElement("li"); li.className="empty-cart"; li.textContent="இதுவரை எந்தப் பொருளும் சேர்க்கப்படவில்லை."; cartItems.appendChild(li); return; }
  cart.forEach((item,index)=>{ const li=document.createElement("li"); li.textContent=item; const remove=document.createElement("button"); remove.type="button"; remove.className="remove-item"; remove.textContent="நீக்கு"; remove.addEventListener("click",()=>{cart.splice(index,1);drawCart();}); li.appendChild(remove); cartItems.appendChild(li); });
}
document.querySelectorAll(".add-to-cart").forEach(button=>button.addEventListener("click",()=>{
  const product=button.dataset.product;
  if(product==="நூல் வெளியீடுகள்"){ document.getElementById("customerAddress")?.scrollIntoView({behavior:"smooth"}); alert("விரும்பும் நூலின் பெயரை முகவரிப் பகுதியில் குறிப்பிடுங்கள்."); return; }
  cart.push(product);drawCart();document.getElementById("order")?.scrollIntoView({behavior:"smooth",block:"start"});
}));
const orderForm=document.getElementById("orderForm");
if(orderForm) orderForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(cart.length===0){alert("முதலில் குறைந்தது ஒரு வெளியீட்டையாவது கூடையில் சேர்க்கவும்.");return;}
  const name=document.getElementById("customerName").value.trim();
  const phone=document.getElementById("customerPhone").value.trim();
  const address=document.getElementById("customerAddress").value.trim();
  const payment=document.getElementById("paymentMethod").value;
  if(payment==="card"){alert("Visa / Mastercard கட்டணம் PayHere அனுமதி மற்றும் பாதுகாப்பான இணைப்பு கிடைத்த பின்னர் செயல்படுத்தப்படும். தற்போது வங்கி வைப்பு முறையைத் தேர்ந்தெடுக்கவும்.");return;}
  const subject=encodeURIComponent("தாய்நிலம் இணையவழி முன்பதிவு – வங்கி வைப்பு");
  const body=encodeURIComponent("நிறுவனம்: THAAI NILAM PUBLICATION (PVT) LTD\nபெயர்: "+name+"\nதொலைபேசி: "+phone+"\nவிநியோக முகவரி: "+address+"\nகட்டண முறை: வங்கி வைப்பு / வங்கிப் பரிமாற்றம்\n\nதெரிவுசெய்த வெளியீடுகள்:\n- "+cart.join("\n- ")+"\n\nதயவுசெய்து இறுதித் தொகை, விநியோகக் கட்டணம் மற்றும் நிறுவன வங்கிக் கணக்கு விபரங்களை உறுதிப்படுத்தி அனுப்பவும். வைப்புச் சீட்டு / பரிவர்த்தனை ஆதாரத்தை எங்கு அனுப்புவது என்பதையும் தெரிவிக்கவும்.");
  window.location.href="mailto:thaainilampublications@gmail.com?subject="+subject+"&body="+body;
});