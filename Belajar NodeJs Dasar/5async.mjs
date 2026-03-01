function samplePromise() {
  return Promise.resolve("abhysta");
}

const name = await samplePromise();
console.info(name);
