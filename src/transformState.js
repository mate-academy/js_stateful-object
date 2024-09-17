'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here

  for (const transform of transforms) {
    const key = transform.operation;

    switch (key) {
      case 'addProperties' :
        Object.assign(state, transform.properties);
        break;
      case 'removeProperties' :
        for (const property of transform.properties) {
          delete state[property];
        }
        break;
      case 'clear' :
        for (const property in state) {
          delete state[property];
        }
        break;
    }
  }

  return state;
}

module.exports = transformState;
