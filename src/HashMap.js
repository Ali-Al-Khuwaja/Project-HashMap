import { Node } from './Node.js';
export class HashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.buckets = new Array(16);
  }
  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let element = 0; element < key.length; element++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(element);
      hashCode = hashCode % this.capacity;
    }

    return hashCode;
  }
  set(key, value) {
    //what?
    let node = new Node(key, value);
    //where?
    let bucketIndex = this.hash(key);
    // but before that !
    if (this.buckets[bucketIndex] === undefined) {
      // is slot empty ?
      this.buckets[bucketIndex] = node; // yes, assign
    } else if (this.buckets[bucketIndex].key === key) {
      // is slot.key == slot.key ?
      this.buckets[bucketIndex].value = value; // then overwrite the value of that slot
      // what if the bucketIndex was in a linked list ? ask chatgpt later or do it yourself
    } else if (this.buckets[bucketIndex] !== undefined) {
      // is slot NOT empty ?
      this.buckets[bucketIndex].nextNode = node; // add it to the chain of nodes
    }
  }
}
