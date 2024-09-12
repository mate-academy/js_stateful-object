'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const transform of transforms) {
    switch (transform.operation) {
      case 'addProperties':
        Object.assign(state, transform.properties);
        break;

      case 'clear':
        Object.keys(state).forEach(property => delete state[property]);
        break;

      case 'removeProperties':
        for (const property of transform.properties) {
          delete state[property];
        }
    }
  }

  return state;
}

module.exports = transformState;
