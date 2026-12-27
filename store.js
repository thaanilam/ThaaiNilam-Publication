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
  const subject=encodeURIComponent("தாய்நிலம் இணையவழி முன்பதிவு");
  const body=encodeURIComponent("பெயர்: "+name+"\nதொலைபேசி: "+phone+"\nமுகவரி: "+address+"\n\nதெரிவுசெய்த வெளியீடுகள்:\n- "+cart.join("\n- ")+"\n\nவிலை மற்றும் விநியோகத்தை உறுதிப்படுத்தவும்.");
  window.location.href="mailto:thaainilampublications@gmail.com?subject="+subject+"&body="+body;
});