/**
 * Detects duplicate request identifiers within a configurable TTL window.
 */
class DuplicateRequestDetector {
  /**
   * @param {Object} options
   * @param {number} options.ttl Time in milliseconds before a request ID expires.
   */
  constructor(options = {}) {
    const defaultTtl = 5000;

    this.ttl = Number.isInteger(options.ttl) && options.ttl > 0
      ? options.ttl
      : defaultTtl;

    this.requests = new Map();
  }

  /**
   * Checks whether a request ID has already been seen within the TTL window.
   *
   * @param {string} requestId
   * @returns {boolean}
   */
  isDuplicate(requestId) {
    this.cleanup();

    if (typeof requestId !== 'string' || requestId.trim() === '') {
      return false;
    }

    const now = Date.now();
    const existingTimestamp = this.requests.get(requestId);

    if (existingTimestamp && now - existingTimestamp < this.ttl) {
      return true;
    }

    this.requests.set(requestId, now);
    return false;
  }

  /**
   * Removes expired request IDs from memory.
   */
  cleanup() {
    const now = Date.now();

    for (const [requestId, timestamp] of this.requests.entries()) {
      if (now - timestamp >= this.ttl) {
        this.requests.delete(requestId);
      }
    }
  }

  /**
   * Clears all tracked request IDs.
   */
  clear() {
    this.requests.clear();
  }

  /**
   * Returns the number of currently tracked request IDs.
   *
   * @returns {number}
   */
  size() {
    this.cleanup();
    return this.requests.size;
  }
}

module.exports = DuplicateRequestDetector;