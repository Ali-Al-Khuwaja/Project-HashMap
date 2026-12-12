import { HashMap } from './HashMap.js';
const map = new HashMap(); // Create hashmap
const key = 'apple'; // what to hash - for testing only
const bucketIndex = map.hash(key); // hash it - for testing only
map.set('apple', 'green'); // set hashed value as key and a value to it
map.set('apple', 'red'); // overwrite it
console.log(map.buckets[bucketIndex].value);
