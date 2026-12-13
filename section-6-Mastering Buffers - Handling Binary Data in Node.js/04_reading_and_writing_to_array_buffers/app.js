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
console.log(view[4]);