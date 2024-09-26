'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here

  for (const object of transforms) {
    switch (object.operation) {
      case ('addProperties'):
        Object.assign(state, object.properties);
        break;

      case ('removeProperties'):
        for (const key of object.properties) {
          delete state[key];
        }
        break;

      case (`clear`):
        for (const key in state) {
          delete state[key];
        }
        break;
    }
  }
}

module.exports = transformState;
