'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const transform of transforms) {
    if (transform.operation === 'addProperties') {
      Object.assign(state, transform.properties);
    }

    if (transform.operation === 'removeProperties') {
      for (const key of transform.properties) {
        delete state[key];
      }
    }

    if (transform.operation === 'clear') {
      for (const key in state) {
        delete state[key];
      }
    }
  }
}

module.exports = transformState;
