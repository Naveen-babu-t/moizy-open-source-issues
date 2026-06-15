const DuplicateRequestDetector = require('../utils/DuplicateRequestDetector2');

const wait = (ms) => new Promise((resolve) => {
  setTimeout(resolve, ms);
});

async function testDuplicateDetection() {
  const detector = new DuplicateRequestDetector({ ttl: 1000 });

  console.log(detector.isDuplicate('create-order-123'));
  console.log(detector.isDuplicate('create-order-123'));
}

async function testDifferentRequestIds() {
  const detector = new DuplicateRequestDetector({ ttl: 1000 });

  console.log(detector.isDuplicate('request-1'));
  console.log(detector.isDuplicate('request-2'));
  console.log(detector.isDuplicate('request-1'));
}

async function testTtlExpiration() {
  const detector = new DuplicateRequestDetector({ ttl: 100 });

  console.log(detector.isDuplicate('payment-1'));
  console.log(detector.isDuplicate('payment-1'));

  await wait(150);

  console.log(detector.isDuplicate('payment-1'));
}

function testInvalidRequestIds() {
  const detector = new DuplicateRequestDetector();

  console.log(detector.isDuplicate(''));
  console.log(detector.isDuplicate('   '));
  console.log(detector.isDuplicate(null));
  console.log(detector.isDuplicate(undefined));
}

function testClear() {
  const detector = new DuplicateRequestDetector();

  console.log(detector.isDuplicate('email-1'));
  console.log(detector.isDuplicate('email-1'));

  detector.clear();

  console.log(detector.isDuplicate('email-1'));
}

async function testMemoryCleanup() {
  const detector = new DuplicateRequestDetector({ ttl: 100 });

  detector.isDuplicate('old-request-1');
  detector.isDuplicate('old-request-2');

  console.log(detector.size());

  await wait(150);

  console.log(detector.size());
}

function testInvalidTtlFallsBackToDefault() {
  const detector = new DuplicateRequestDetector({ ttl: -1 });

  console.log(detector.ttl > 0);
}

async function runTests() {
  await testDuplicateDetection();
  await testDifferentRequestIds();
  await testTtlExpiration();
  testInvalidRequestIds();
  testClear();
  await testMemoryCleanup();
  testInvalidTtlFallsBackToDefault();
}

runTests();