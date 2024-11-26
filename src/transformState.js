'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const key of transforms) {
    switch (key.operation) {
      case 'addProperties':
        Object.assign(state, key.properties);
        break;

      case 'removeProperties':
        for (const property of key.properties) {
          delete state[property];
        }
        break;

      case 'clear':
        for (const property in state) {
          delete state[property];
        }
        break;
    }
  }

  return state;
}
module.exports = transformState;
