// LIVORA CHECKOUT - browser-side demonstration only
(function(){
 const cart=JSON.parse(localStorage.getItem('cart'))||[];
 const layout=document.getElementById('checkoutLayout');
 const empty=document.getElementById('checkoutEmpty');
 const form=document.getElementById('checkoutForm');
 const success=document.getElementById('orderSuccess');
 const money=n=>'₱'+Number(n||0).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
 if(!cart.length){layout.hidden=true;empty.hidden=false;return;}
 let subtotal=0;
 document.getElementById('checkoutItems').innerHTML=cart.map(item=>{
  const qty=Math.max(1,Number(item.quantity)||1),line=(Number(item.price)||0)*qty;subtotal+=line;
  return `<div class="checkout-line" data-product-name="${String(item.name).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}" role="link" tabindex="0" aria-label="View details for ${String(item.name).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')} " style="cursor:pointer;"><img src="${item.image||'images/livora-logo.png'}" alt=""><div><strong>${item.name}</strong><small>Qty: ${qty}${item.color?' · Color: '+item.color:''}</small></div><span>${money(line)}</span></div>`;
 }).join('');

 // Let customers open the matching product details from the checkout summary.
 document.querySelectorAll('#checkoutItems .checkout-line').forEach(row=>{
  const openDetails=()=>{
   const productName=row.dataset.productName;
   if(productName){
    window.location.href='product-details.html?name='+encodeURIComponent(productName);
   }
  };
  row.addEventListener('click',openDetails);
  row.addEventListener('keydown',event=>{
   if(event.key==='Enter'||event.key===' '){
    event.preventDefault();
    openDetails();
   }
  });
 });
 document.getElementById('checkoutSubtotal').textContent=money(subtotal);
 document.getElementById('checkoutTotal').textContent=money(subtotal);
 form.addEventListener('submit',function(event){
  event.preventDefault();
  const error=document.getElementById('checkoutError');error.textContent='';
  if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form).entries());
  const reference='LVR-'+Date.now().toString().slice(-8);
  const order={reference,customer:{fullName:data.fullName,email:data.email,phone:data.phone,address:data.address,city:data.city,province:data.province,postalCode:data.postalCode||'',notes:data.notes||''},payment:data.payment,items:cart,subtotal,createdAt:new Date().toISOString(),status:'Pending confirmation'};
  const orders=JSON.parse(localStorage.getItem('livoraOrders'))||[];orders.push(order);localStorage.setItem('livoraOrders',JSON.stringify(orders));
  localStorage.removeItem('cart');
  layout.hidden=true;success.hidden=false;
  success.innerHTML=`<h2>Thank you, ${String(data.fullName).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}.</h2><p>Your order details have been saved in this browser for demonstration. LIVORA would contact you to confirm delivery arrangements and any delivery charge.</p><div class="order-reference">${reference}</div><p><strong>Order subtotal:</strong> ${money(subtotal)}<br><strong>Payment:</strong> ${data.payment}<br><strong>Status:</strong> Pending confirmation</p><a href="products.html">Continue Shopping</a>`;
  if(typeof updateCartCount==='function')updateCartCount();
 });
})();
