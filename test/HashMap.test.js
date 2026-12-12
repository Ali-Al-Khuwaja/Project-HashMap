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
});
