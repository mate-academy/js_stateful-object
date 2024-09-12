'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const transform of transforms) {
    switch (transform.operation) {
      case 'clear':
        for (const key in state) {
          delete state[key];
        }
        break;
      case 'removeProperties':
        for (const prop of transform.properties) {
          delete state[prop];
        }
        break;
      case 'addProperties':
        Object.assign(state, transform.properties);
        break;
      default:
        throw Error('unknown transform');
    }
  }
}

module.exports = transformState;
