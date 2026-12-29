document.addEventListener('DOMContentLoaded',()=>{
  const id=new URLSearchParams(location.search).get('id'), p=JazminDemo.find(id), area=document.getElementById('product-detail');
  if(!p){area.replaceChildren();const heading=document.createElement('h1');heading.textContent='Sample product not found';const back=document.createElement('a');back.href='products.html';back.className='demo-primary';back.textContent='Browse catalog';area.append(heading,back);return;}
  document.title=p.title+' | Jazmin Collection Demo';
  document.getElementById('main-image').src=p.image;document.getElementById('main-image').alt=p.title;
  document.getElementById('detail-title').textContent=p.title;document.getElementById('detail-price').textContent=JazminDemo.format(p.price)+' · sample';document.getElementById('description').textContent=p.description;
  const qty=document.getElementById('quantity'),status=document.getElementById('detail-status'), wish=document.getElementById('wish');
  document.getElementById('decrease-qty').addEventListener('click',()=>qty.value=Math.max(1,Number(qty.value||1)-1));
  document.getElementById('increase-qty').addEventListener('click',()=>qty.value=Math.min(99,Number(qty.value||1)+1));
  document.getElementById('add-to-cart').addEventListener('click',()=>{const count=Number(qty.value);if(!Number.isInteger(count)||count<1||count>99){status.textContent='Choose a quantity from 1 to 99.';return;}status.textContent=JazminDemo.add(p.id,count)?'Added to demo cart.':'Storage unavailable; cart not saved.';});
  function updateWish(){const saved=JazminDemo.favorites().includes(p.id);wish.textContent=saved?'Saved to wishlist':'Save to wishlist';wish.setAttribute('aria-pressed',String(saved));}
  wish.addEventListener('click',()=>{if(JazminDemo.toggleFavorite(p.id))updateWish();else status.textContent='Storage unavailable.';});updateWish();
});
