import { HashMap } from '../src/HashMap';
describe('hash', () => {
  test('returns an index within the bucket range', () => {
    const map = new HashMap();
    const index = map.hash('apple');

    expect(index).toBeGreaterThanOrEqual(0);
    expect(index).toBeLessThan(16);
  });
  test('returns an index within the bucket range for large keys', () => {
    const map = new HashMap();
    const index = map.hash('a much longer key');

    expect(index).toBeGreaterThanOrEqual(0);
    expect(index).toBeLessThan(16);
  });
});
describe('set', () => {
  test('returns the correct node data?', () => {
    const map = new HashMap(); // Create hashmap
    const key = 'apple'; // what to hash - for testing only
    const bucketIndex = map.hash(key); // hash it - for testing only
    map.set('apple', 'green'); // set hashed value as key and a value to it
    expect(map.buckets[bucketIndex]).toBeDefined();
    expect(map.buckets[bucketIndex].key).toBe('apple');
    expect(map.buckets[bucketIndex].value).toBe('green');
  });
  test('replaces the old value with the new one', () => {
    const map = new HashMap(); // Create hashmap
    const key = 'apple'; // what to hash - for testing only
    const bucketIndex = map.hash(key); // hash it - for testing only
    map.set('apple', 'green'); // set hashed value as key and a value to it
    map.set('apple', 'red'); // overwrite it
    expect(map.buckets[bucketIndex].value).toBe('red');
  });
  test('appends to the end of the chain with three colliding keys', () => {
    const map = new HashMap();
    map.hash = () => 0;
    map.set('apple', 'green');
    map.set('banana', 'yellow');
    map.set('cherry', 'red');

    expect(map.buckets[0].key).toBe('apple');
    expect(map.buckets[0].nextNode.key).toBe('banana');
    expect(map.buckets[0].nextNode.nextNode.key).toBe('cherry');
  });
});
describe('get', () => {
  test('returns undefined on non existing keys', () => {
    const map = new HashMap(); // Create hashmap
    expect(map.get('wow')).toBe(undefined);
  });
  test('returns a value of a key', () => {
    const map = new HashMap(); // Create hashmap
    const key = 'apple'; // what to hash - for testing only
    const bucketIndex = map.hash(key); // hash it - for testing only
    map.set('apple', 'green'); // set hashed value as key and a value to it
    expect(map.get('apple')).toBe('green');
  });
  test('returns a value of a key inside of a linked list', () => {
    const map = new HashMap();
    map.hash = () => 0;
    map.set('apple', 'green');
    map.set('banana', 'yellow');
    map.set('cherry', 'red');

    expect(map.get('cherry')).toBe('red');
  });
  test('returns undefined when key is not in an occupied bucket', () => {
    const map = new HashMap();
    map.hash = () => 0;

    map.set('apple', 'green');
    map.set('banana', 'yellow');

    expect(map.get('pear')).toBeUndefined();
  });
});
