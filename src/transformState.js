'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here

  for (const transform of transforms) {
    switch (transform['operation']) {
      case 'addProperties':
        Object.assign(state, transform['properties']);
        break;

      case 'removeProperties':
        for (const value of transform['properties']) {
          delete state[value];
        } break;

      case 'clear':
        for (const key in state) {
          delete state[key];
        }
    }
  }
}
// if (state.hasOwnProperty(value))
// if (state[transform['properties']] === value)
// if (value in state)

module.exports = transformState;
