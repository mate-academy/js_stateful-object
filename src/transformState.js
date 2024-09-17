'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const newOperation of transforms) {
    if (newOperation.operation === 'addProperties') {
      const newOperationProperties = newOperation.properties;

      for (const newKey in newOperationProperties) {
        state[newKey] = newOperationProperties[newKey];
      }
    }

    if (newOperation.operation === 'removeProperties') {
      for (const newKey of newOperation.properties) {
        delete state[newKey];
      }
    }

    if (newOperation.operation === 'clear') {
      Object.keys(state).forEach(k => delete state[k]);
    }
  }

  return state;
}

module.exports = transformState;
