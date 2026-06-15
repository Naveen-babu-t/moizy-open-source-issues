const DuplicateRequestDetector = require('../utils/DuplicateRequestDetector2');

const detector = new DuplicateRequestDetector({
  ttl: 5000
});

function processOrder(orderId) {
  if (detector.isDuplicate(orderId)) {
    console.log(`Duplicate request blocked: ${orderId}`);
    return;
  }

  console.log(`Processing order: ${orderId}`);
}

processOrder('create-order-123');
processOrder('create-order-123');
processOrder('create-order-456');