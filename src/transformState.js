'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (let i = 0; i < transforms.length; i++) {
    if (transforms[i].operation === 'addProperties') {
      for (const key in transforms[i].properties) {
        state[key] = (transforms[i].properties)[key];
      }
    }

    if (transforms[i].operation === 'removeProperties') {
      for (const key in transforms[i].properties) {
        for (const keys in state) {
          if (keys === (transforms[i].properties)[key]) {
            delete state[keys];
          }
        }
      }
    }

    if (transforms[i].operation === 'clear') {
      for (const keys in state) {
        delete state[keys];
      }
    }
  }

  return state;
}

module.exports = transformState;
