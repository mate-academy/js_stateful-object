'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const keyOfTramsform of transforms) {
    switch (keyOfTramsform.operation) {
      case 'addProperties':
        Object.assign(state, keyOfTramsform.properties);
        break;

      case 'removeProperties':
        for (const key of keyOfTramsform.properties) {
          delete state[key];
        }
        break;

      case 'clear':
        for (const key of Object.keys(state)) {
          delete state[key];
        }
        break;

      default:
        break;
    }
  }
}

module.exports = transformState;
