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
    } else {
      // slot is NOT empty, so walk the chain
      let current = this.buckets[bucketIndex]; // start at the first node
      while (current) {
        if (current.key === key) {
          current.value = value; // same key? overwrite, then stop
          return;
        }
        if (current.nextNode === null) {
          current.nextNode = node; // last node in the chain? add the new one after it
          return;
        }
        current = current.nextNode; // otherwise move to the next node and repeat
      }
    }
  }
  get(key) {
    let hashedIndex = this.hash(key); //where
    if (this.buckets[hashedIndex] === undefined) {
      // bucket is empty
      return undefined;
    } else {
      // else , search through linked nodes
      let current = this.buckets[hashedIndex];

      while (current) {
        // while current node is not a null
        if (current.nextNode === null) {
          // the bucket is not a linked list @
          if (current.key === key) {
            return current.value;
          } else {
            return undefined;
          }
        } else {
          // the bucket IS a linked list
          if (current.key === key) {
            return current.value;
          } else {
            current = current.nextNode;
          }
        }
      }
    }
  }
}
