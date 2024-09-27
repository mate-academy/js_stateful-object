'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const transform of transforms) {
    switch (transform.operation) {
      case ('addProperties'):
        Object.assign(state, transform.properties);
        break;
      case ('removeProperties'):
        for (const i of transform.properties) {
          delete state[i];
        }
        break;

      case ('clear'): {
        for (const j in state) {
          delete state[j];
        }
        break;
      }
      default:
        break;
    }
  }

  return state;
}

module.exports = transformState;
