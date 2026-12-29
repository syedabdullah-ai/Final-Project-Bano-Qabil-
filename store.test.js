const {test,beforeEach}=require('node:test'),assert=require('node:assert/strict');
const memory=new Map();global.localStorage={getItem:key=>memory.get(key)||null,setItem:(key,value)=>memory.set(key,value)};
const s=require('./store.js');beforeEach(()=>memory.clear());
test('six original catalog entries have distinct valid IDs',()=>{assert.equal(s.catalog.length,6);assert.equal(new Set(s.catalog.map(x=>x.id)).size,6);assert.equal(s.find(999),undefined);});
test('cart quantities update and remove without invalid entries',()=>{assert.equal(s.add(1,2),true);assert.equal(s.add(1,1),true);assert.deepEqual(s.cart(),{'1':3});assert.equal(s.setQty(1,0),true);assert.deepEqual(s.cart(),{});assert.equal(s.add(999),false);assert.equal(s.add(1,0.5),false);});
test('favorites toggle and remain consistent',()=>{assert.equal(s.toggleFavorite(2),true);assert.deepEqual(s.favorites(),[2]);assert.equal(s.toggleFavorite(2),true);assert.deepEqual(s.favorites(),[]);});
test('corrupt data is ignored and blocked storage fails honestly',()=>{memory.set('jazmin-coursework-cart-v1','{oops');assert.deepEqual(s.cart(),{});const set=localStorage.setItem;localStorage.setItem=()=>{throw Error('blocked')};assert.equal(s.add(1),false);localStorage.setItem=set;});
