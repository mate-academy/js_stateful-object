'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (const transformsValue of transforms) {
    const { operation, properties } = transformsValue;

    if (operation === 'addProperties') {
      for (const prop in properties) {
        state[prop] = properties[prop];
      }
    }

    if (operation === 'removeProperties') {
      for (const propValue of properties) {
        const propertyGoingToDelete = propValue;

        delete state[propertyGoingToDelete];
      }
    }

    if (operation === 'clear') {
      for (const key in state) {
        delete state[key];
      }
    }
  }

  return state;
}

module.exports = transformState;
