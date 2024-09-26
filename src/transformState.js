'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const value of transforms) {
    switch (value.operation) {
      case 'addProperties':
        for (const prop in value.properties) {
          state[prop] = value.properties[prop];
        }
        break;

      case 'removeProperties':
        for (const prop of value.properties) {
          if (prop in state) {
            delete state[prop];
          }
        }
        break;

      case 'clear':
        for (const prop in state) {
          delete state[prop];
        }
        break;

      default:
        break;
    }
  }

  return state;
}

module.exports = transformState;
