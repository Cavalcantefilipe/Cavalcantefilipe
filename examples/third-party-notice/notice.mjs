// Original educational example. No vendor code or real target identifiers.
export function parseNotice(input) {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TypeError('Invalid notice');
  }
  const message = input.message;
  if (typeof message !== 'string' || message.length > 500) {
    throw new TypeError('Invalid message');
  }
  return message;
}

export function renderNotice(target, input) {
  target.textContent = parseNotice(input);
}
