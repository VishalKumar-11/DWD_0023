// Simple interactions for the lab demo
const find = selector => document.querySelector(selector);
const menu = find('.toggle');
menu.onclick = () => menu.setAttribute('aria-expanded',find('.bar').classList.toggle('open'));
document.querySelectorAll('dialog').forEach(box => {
  box.insertAdjacentHTML('afterbegin','<button class="close" aria-label="Close">×</button>');
  box.querySelector('.close').onclick = () => box.close();
});
document.querySelectorAll('[data-open],nav a').forEach(link => {
  link.onclick = () => {
    find('.bar').classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    if(link.dataset.open){
      find('dialog[open]')?.close();
      find('#'+link.dataset.open).showModal();
    }
  };
});
const products = [
  ['Daypack',499,'bag','Accessories'],
  ['Classic watch',799,'watch','Accessories'],
  ['Cotton T-shirt',799,'shirt','Clothing'],
  ['Ceramic mug',299,'mug','Hostel']
];
const qty = [0,0,0,0];
function showProducts(){
  find('#products').innerHTML='';
  products.forEach(([name,price,image,category],i)=>{
    if(find('#filter').selectedIndex && category!==find('#filter').value) return;
    find('#products').insertAdjacentHTML('beforeend',`
      <article><img src="${image}.svg" alt="${name}">
      <button aria-label="Add ${name}" onclick="changeQty(${i},1);find('#cart').showModal()">+</button>
      <h3>${name}</h3><p>₹${price}</p></article>`);
  });
}
find('#filter').onchange=showProducts;
showProducts();
function changeQty(i,amount){
  qty[i]+=amount;
  let total=0, count=0, html='';
  products.forEach(([name,price],j)=>{
    if(!qty[j]) return;
    total+=qty[j]*price;
    count+=qty[j];
    html+=`<div class="row"><strong>${name}</strong>
      <div><button aria-label="Remove ${name}" onclick="changeQty(${j},-1)">−</button>
      &nbsp; ${qty[j]} &nbsp;
      <button aria-label="More ${name}" onclick="changeQty(${j},1)">+</button></div>
      ₹${price*qty[j]}</div>`;
  });
  find('#count').textContent=count;
  find('#items').innerHTML=count?html+'<h3>Total ₹'+total+'</h3>':'<p>Your cart is empty.</p>';
}
changeQty(0,0);
find('#continue').onclick=()=>{find('#cart').close();location.hash='shop'};
const arrival=find('[name=arrival]'), departure=find('[name=departure]');
const today=new Date();
arrival.min=new Date(today-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
document.querySelectorAll('form').forEach(form=>{
  const result=form.querySelector('output');
  form.oninput=form.onreset=()=>result.textContent='';
  form.onsubmit=event=>{
    event.preventDefault();
    if(form.contains(arrival)){
      result.textContent=departure.value<=arrival.value?'Check-out must be after check-in.':
        form.elements.room.value+' room for '+form.elements.guests.value+' guest(s), '+arrival.value+' to '+departure.value+'. Demo only. No reservation made.';
    }else result.textContent='Registration details are valid. Demo only. No data sent.';
  };
});
