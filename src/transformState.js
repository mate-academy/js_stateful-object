'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here

  for (const obj of transforms) {
    switch (obj.operation) {
      case 'addProperties':
        Object.assign(state, obj.properties);
        break;

      case 'removeProperties':
        for (const item of obj.properties) {
          delete state[item];
        }
        break;

      case 'clear':
        Object.keys(state).forEach(function(key) {
          delete state[key];
        });
        break;

      default: break;
    }
  }

  return state;
}

module.exports = transformState;
