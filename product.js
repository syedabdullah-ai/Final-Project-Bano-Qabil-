document.addEventListener('DOMContentLoaded',()=>{
  const grid=document.getElementById('products-container'), status=document.getElementById('catalog-status'), category=document.getElementById('category-filter'), search=document.getElementById('product-search'), sort=document.getElementById('sort-filter'), max=document.getElementById('price-filter'), label=document.getElementById('price-label'), favorites=document.getElementById('favorites-filter');
  if(!grid)return;
  const params=new URLSearchParams(location.search), valid=['all','men','women','children'];
  const entry=params.get('category');if(valid.includes(entry))category.value=entry;
  function render(){
    label.textContent=JazminDemo.format(Number(max.value));
    let items=JazminDemo.catalog.filter(p=>(category.value==='all'||p.category===category.value)&&p.title.toLowerCase().includes(search.value.trim().toLowerCase())&&p.price<=Number(max.value)&&(!favorites.checked||JazminDemo.favorites().includes(p.id)));
    if(sort.value==='low')items.sort((a,b)=>a.price-b.price);
    if(sort.value==='high')items.sort((a,b)=>b.price-a.price);
    grid.replaceChildren();status.textContent=items.length+' sample products';
    if(!items.length){const empty=document.createElement('p');empty.className='demo-empty';empty.textContent='No matching sample items. Change your filters.';grid.append(empty);}
    for(const p of items){
      const card=document.createElement('article');card.className='product-card demo-card';
      const picture=document.createElement('div');picture.className='product-image';
      const img=document.createElement('img');img.src=p.image;img.alt=p.title;img.loading='lazy';picture.append(img);
      const info=document.createElement('div');info.className='product-info';
      const title=document.createElement('h2');title.className='product-title';title.textContent=p.title;
      const price=document.createElement('p');price.className='demo-price';price.textContent=JazminDemo.format(p.price)+' · sample';
      const actions=document.createElement('div');actions.className='demo-actions';
      const details=document.createElement('a');details.href='product-detail.html?id='+p.id;details.className='demo-secondary';details.textContent='Details';details.setAttribute('aria-label','Details for '+p.title);
      const add=document.createElement('button');add.type='button';add.className='demo-primary';add.textContent='Add to cart';add.setAttribute('aria-label','Add '+p.title+' to cart');add.addEventListener('click',()=>{status.textContent=JazminDemo.add(p.id)?p.title+' added to demo cart.':'Storage unavailable. Cart was not saved.';});
      const wish=document.createElement('button');wish.type='button';wish.className='demo-secondary';wish.textContent=JazminDemo.favorites().includes(p.id)?'Saved':'Save';wish.setAttribute('aria-pressed',String(JazminDemo.favorites().includes(p.id)));wish.setAttribute('aria-label','Save '+p.title);wish.addEventListener('click',()=>{if(JazminDemo.toggleFavorite(p.id))render();else status.textContent='Storage unavailable.';});
      actions.append(details,add,wish);info.append(title,price,actions);card.append(picture,info);grid.append(card);
    }
  }
  [category,search,sort,max,favorites].forEach(input=>input.addEventListener('input',render));document.getElementById('clear-filters').addEventListener('click',()=>{category.value='all';search.value='';sort.value='default';max.value=max.max;favorites.checked=false;render();});render();
  // Retain the public API learning example as an explicit, optional read-only preview.
  const apiBtn=document.getElementById('api-preview'), apiStatus=document.getElementById('api-status'), apiList=document.getElementById('api-list');
  apiBtn.addEventListener('click',async()=>{
    apiBtn.disabled=true;apiStatus.textContent='Loading public sample data…';apiList.replaceChildren();
    const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),7000);
    try {const res=await fetch('https://fakestoreapi.com/products',{signal:controller.signal});if(!res.ok)throw Error('HTTP '+res.status);const data=await res.json();if(!Array.isArray(data))throw Error('Unexpected data');const items=data.filter(p=>typeof p?.title==='string'&&typeof p.price==='number'&&Number.isFinite(p.price)).slice(0,6);for(const item of items){const li=document.createElement('li');li.textContent=item.title+' · USD '+item.price.toFixed(2);apiList.append(li);}apiStatus.textContent=items.length?items.length+' read-only products from the example API. Not part of the textile catalog.':'No valid sample products received.';}
    catch{apiStatus.textContent='Public sample API unavailable. The local catalog remains fully usable.';}
    finally{clearTimeout(timeout);apiBtn.disabled=false;}
  });
});
