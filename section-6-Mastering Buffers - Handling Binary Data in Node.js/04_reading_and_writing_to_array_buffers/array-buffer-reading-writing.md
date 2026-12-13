# 4. Reading and Writing to Array Buffers

To read and write values in an `ArrayBuffer`, we can use
**TypedArrays**.

## Example

``` javascript
const arrayBuffer = new ArrayBuffer(4);

const view = new Uint8Array(arrayBuffer);

// Writing values
view[0] = 10;
view[1] = 20;
view[2] = 30;
view[3] = 40;

// Reading values
console.log(view[0]);
console.log(view[1]);
console.log(view[2]);
console.log(view[3]);
```

## Output

``` text
10
20
30
40
```

## Explanation

1.  `new ArrayBuffer(4)` creates 4 bytes.
2.  `Uint8Array` creates a view over those bytes.
3.  `view[0] = 10` writes 10 into the first byte.
4.  `view[0]` reads the first byte.

**Remember:** `ArrayBuffer` stores memory, while `TypedArray` provides
access to that memory.
