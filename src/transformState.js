'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const item of transforms) {
    switch (item.operation) {
      case 'addProperties':
        Object.assign(state, item.properties);
        break;
      case 'removeProperties':
        for (const items of item.properties) {
          delete state[items];
        }
        break;
      case 'clear':
        for (const key in state) {
          delete state[key];
        }
        break;
    }
  }

  return state;
}

module.exports = transformState;
