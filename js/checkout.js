// LIVORA CHECKOUT - browser-side demonstration only
(function(){
 const cart=JSON.parse(localStorage.getItem('cart'))||[];
 const layout=document.getElementById('checkoutLayout');
 const empty=document.getElementById('checkoutEmpty');
 const form=document.getElementById('checkoutForm');
 const success=document.getElementById('orderSuccess');
 const money=n=>'₱'+Number(n||0).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch(error){return fallback;}};
 const safe=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 if(!cart.length){layout.hidden=true;empty.hidden=false;return;}
 const user=read('loggedInUser',null);
 const emailKey=user&&user.email?user.email.toLowerCase().replace(/[^a-z0-9]/g,'_'):'';
 let savedAddresses=emailKey?read('livoraAddresses_'+emailKey,[]):[];
 let selectedAddress=savedAddresses.length?'saved-0':'new';
 const addressList=document.getElementById('savedAddressList');
 const newFields=document.getElementById('newAddressFields');
 const showNew=document.getElementById('showNewAddress');
 const cancelNew=document.getElementById('cancelNewAddress');
 const addressInputs=['addressLabel','deliveryName','deliveryPhone','deliveryAddress','deliveryCity','deliveryProvince','deliveryPostalCode','deliveryNotes'].map(id=>document.getElementById(id));
 const setNewAddressVisible=visible=>{
  newFields.hidden=!visible;
  addressInputs.forEach(input=>{if(input)input.required=visible && input.id!=='deliveryPostalCode' && input.id!=='deliveryNotes';});
  showNew.hidden=visible;
  if(cancelNew)cancelNew.hidden=!visible;
  if(visible){selectedAddress='new';addressList.querySelectorAll('input[name="savedAddress"]').forEach(input=>input.checked=false);}
 };
 const renderAddresses=()=>{
  if(!savedAddresses.length){addressList.innerHTML='<p class="no-saved-address">You do not have a saved delivery address yet. Add one below to continue.</p>';setNewAddressVisible(true);showNew.hidden=true;return;}
  addressList.innerHTML=savedAddresses.map((address,index)=>`<label class="saved-address-card ${selectedAddress==='saved-'+index?'is-selected':''}"><input type="radio" name="savedAddress" value="${index}" ${selectedAddress==='saved-'+index?'checked':''}><span class="saved-address-content"><span class="saved-address-top"><strong>${safe(address.label||'Delivery address')}</strong>${selectedAddress==='saved-'+index?'<small>Selected</small>':''}</span><span>${safe(address.fullName||'')}</span><span>${safe(address.phone||'')}</span><span>${safe(address.address||'')}, ${safe(address.city||'')}, ${safe(address.province||'')} ${safe(address.postalCode||'')}</span></span></label>`).join('');
  addressList.querySelectorAll('input[name="savedAddress"]').forEach(input=>input.addEventListener('change',()=>{selectedAddress='saved-'+input.value;renderAddresses();setNewAddressVisible(false);const chosen=savedAddresses[Number(input.value)];document.getElementById('checkoutPhone').value=chosen.phone||document.getElementById('checkoutPhone').value;}));
  setNewAddressVisible(selectedAddress==='new');
 };
 const fullName=document.getElementById('checkoutFullName');
 const email=document.getElementById('checkoutEmail');
 const phone=document.getElementById('checkoutPhone');
 if(user){fullName.value=user.name||'';email.value=user.email||'';}
 if(savedAddresses.length){phone.value=savedAddresses[0].phone||'';}
 showNew.addEventListener('click',()=>setNewAddressVisible(true));
 cancelNew.addEventListener('click',()=>{selectedAddress=savedAddresses.length?'saved-0':'new';renderAddresses();});
 renderAddresses();
 let subtotal=0;
 document.getElementById('checkoutItems').innerHTML=cart.map(item=>{
  const qty=Math.max(1,Number(item.quantity)||1),line=(Number(item.price)||0)*qty;subtotal+=line;
  return `<div class="checkout-line" data-product-name="${safe(item.name)}" role="link" tabindex="0" aria-label="View details for ${safe(item.name)}" style="cursor:pointer;"><img src="${safe(item.image||'images/livora-logo.png')}" alt=""><div><strong>${safe(item.name)}</strong><small>Qty: ${qty}${item.color?' · Color: '+safe(item.color):''}</small></div><span>${money(line)}</span></div>`;
 }).join('');
 document.querySelectorAll('#checkoutItems .checkout-line').forEach(row=>{
  const openDetails=()=>{const productName=row.dataset.productName;if(productName)window.location.href='product-details.html?name='+encodeURIComponent(productName);};
  row.addEventListener('click',openDetails);
  row.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetails();}});
 });
 document.getElementById('checkoutSubtotal').textContent=money(subtotal);
 document.getElementById('checkoutTotal').textContent=money(subtotal);
 form.addEventListener('submit',function(event){
  event.preventDefault();
  const error=document.getElementById('checkoutError');error.textContent='';
  if(!form.reportValidity())return;
  let deliveryAddress;
  if(selectedAddress==='new'){
   deliveryAddress={label:document.getElementById('addressLabel').value.trim(),fullName:document.getElementById('deliveryName').value.trim(),phone:document.getElementById('deliveryPhone').value.trim(),address:document.getElementById('deliveryAddress').value.trim(),city:document.getElementById('deliveryCity').value.trim(),province:document.getElementById('deliveryProvince').value.trim(),postalCode:document.getElementById('deliveryPostalCode').value.trim(),notes:document.getElementById('deliveryNotes').value.trim()};
   if(user&&document.getElementById('saveNewAddress').checked){savedAddresses.push({...deliveryAddress});localStorage.setItem('livoraAddresses_'+emailKey,JSON.stringify(savedAddresses));}
  }else{
   deliveryAddress={...savedAddresses[Number(selectedAddress.replace('saved-',''))]};
   deliveryAddress.notes='';
  }
  const data=Object.fromEntries(new FormData(form).entries());
  const createdAt=new Date().toISOString();
  const ticketSuffix=Math.floor(100000+Math.random()*900000);
  const reference='LVR-'+createdAt.slice(0,10).replace(/-/g,'')+'-'+ticketSuffix;
  const initialStatus='Pending confirmation';
  const order={reference,customer:{fullName:data.fullName,email:data.email,phone:data.phone,isGuest:!user,address:deliveryAddress.address,city:deliveryAddress.city,province:deliveryAddress.province,postalCode:deliveryAddress.postalCode||'',notes:deliveryAddress.notes||'',deliveryName:deliveryAddress.fullName,deliveryPhone:deliveryAddress.phone,addressLabel:deliveryAddress.label},deliveryAddress,payment:data.payment,items:cart,subtotal,createdAt,status:initialStatus,statusHistory:[{status:initialStatus,updatedAt:createdAt,note:'Your order has been received and is waiting for store confirmation.'}]};
  const orders=read('livoraOrders',[]);orders.push(order);localStorage.setItem('livoraOrders',JSON.stringify(orders));
  localStorage.removeItem('cart');
  layout.hidden=true;success.hidden=false;
  success.innerHTML=`<h2>Thank you, ${safe(data.fullName)}.</h2><p>Your order has been recorded. Keep this order ticket number and the contact number you provided at checkout. You can use both to check the latest delivery update, even without a LIVORA account.</p><div class="order-reference">${reference}</div><p><strong>Deliver to:</strong> ${safe(deliveryAddress.label||'Delivery address')}<br>${safe(deliveryAddress.address)}, ${safe(deliveryAddress.city)}, ${safe(deliveryAddress.province)}<br><strong>Order subtotal:</strong> ${money(subtotal)}<br><strong>Payment:</strong> ${safe(data.payment)}<br><strong>Status:</strong> ${initialStatus}</p><a href="track-order.html?order=${encodeURIComponent(reference)}">Track this order</a> <a href="products.html">Continue Shopping</a><small class="checkout-demo-note">Project demo: order tracking is stored in this browser. A shared database is needed for tracking across devices.</small>`;
  if(typeof updateCartCount==='function')updateCartCount();
 });
})();
