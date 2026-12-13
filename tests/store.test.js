import test from 'node:test';import assert from 'node:assert/strict';import {webcrypto} from 'node:crypto';import {uid} from '../src/store.js';
test('UUID works when randomUUID is unavailable on a local network HTTP page',()=>{
  const original=globalThis.crypto;
  Object.defineProperty(globalThis,'crypto',{value:{getRandomValues:array=>webcrypto.getRandomValues(array)},configurable:true});
  try{const a=uid(),b=uid();assert.match(a,/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);assert.notEqual(a,b)}finally{Object.defineProperty(globalThis,'crypto',{value:original,configurable:true})}
});
