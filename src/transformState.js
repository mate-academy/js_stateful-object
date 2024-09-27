'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const { operation, properties } of transforms) {
    switch (operation) {
      case ('addProperties'):
        Object.assign(state, properties);

        break;

      case ('removeProperties'):
        for (const property of properties) {
          delete state[property];
        }

        break;

      case ('clear'):
        for (const property in state) {
          delete state[property];
        }
    }
  }

  return state;
}

module.exports = transformState;
