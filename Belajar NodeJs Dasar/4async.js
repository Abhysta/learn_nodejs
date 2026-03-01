function samplePromise() {
  return Promise.resolve("abhysta");
}

async function run() {
  const name = await samplePromise();
  console.info(name);
}

run();
