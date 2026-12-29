/* Local sample catalog using the original coursework's bundled images.
   Prices are fictional PKR demo values; no actual merchant, payment or stock. */
(function(root){
  const catalog=[
    {id:1,title:'Shawl collection',category:'women',price:1800,image:'assits/image/home/feature-products/shawls.jpg',description:'Original featured shawl image from the coursework.'},
    {id:2,title:'Kurta Shalwar',category:'men',price:2500,image:'assits/image/home/feature-products/kurta.webp',description:'Original featured kurta shalwar image.'},
    {id:3,title:'Prince coat',category:'men',price:4200,image:'assits/image/home/feature-products/prince.jpg',description:'Original featured prince coat image.'},
    {id:4,title:'Men’s collection',category:'men',price:3000,image:'assits/image/home/collection/male.webp',description:'Illustrative men’s collection sample.'},
    {id:5,title:'Children’s collection',category:'children',price:1500,image:'assits/image/home/collection/childern.webp',description:'Illustrative children’s collection sample.'},
    {id:6,title:'Women’s collection',category:'women',price:2700,image:'assits/image/home/collection/femail.jpg',description:'Illustrative women’s collection sample.'}
  ];
  const key='jazmin-coursework-cart-v1', favoritesKey='jazmin-coursework-favorites-v1';
  const find=id=>catalog.find(item=>item.id===Number(id));
  const format=amount=>new Intl.NumberFormat('en-PK',{style:'currency',currency:'PKR',maximumFractionDigits:0}).format(amount);
  function load(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}}
  function save(key,data){try{localStorage.setItem(key,JSON.stringify(data));return true;}catch{return false;}}
  function cart(){const v=load(key,{});if(!v||typeof v!=='object'||Array.isArray(v))return {};return Object.fromEntries(Object.entries(v).filter(([id,qty])=>find(id)&&Number.isInteger(qty)&&qty>0&&qty<=99));}
  function setQty(id,qty){if(!find(id)||!Number.isInteger(qty))return false;const v=cart();if(qty<1)delete v[id];else v[id]=Math.min(99,qty);let ok=save(key,v);if(ok)refreshCount();return ok;}
  function add(id,qty=1){return Number.isInteger(qty)&&qty>0&&setQty(id,(cart()[id]||0)+qty);}
  function favorites(){const v=load(favoritesKey,[]);return Array.isArray(v)?[...new Set(v.map(Number).filter(id=>find(id)))]:[];}
  function toggleFavorite(id){id=Number(id);if(!find(id))return false;const v=favorites();return save(favoritesKey,v.includes(id)?v.filter(x=>x!==id):[...v,id]);}
  function refreshCount(){if(typeof document==='undefined')return;const total=Object.values(cart()).reduce((a,b)=>a+b,0);document.querySelectorAll('.cart-count').forEach(el=>el.textContent=total);}
  const api={catalog,find,format,cart,setQty,add,favorites,toggleFavorite,refreshCount};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else Object.assign(root,{JazminDemo:api});
})(typeof window!=='undefined'?window:globalThis);
