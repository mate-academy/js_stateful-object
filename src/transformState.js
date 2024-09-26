'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (let i = 0; i < transforms.length; i++) {
    if (transforms[i].operation === 'addProperties') {
      Object.assign(state, transforms[i].properties);
    }

    if (transforms[i].operation === 'removeProperties') {
      for (const key in transforms[i].properties) {
        delete state[transforms[i].properties[key]];
      }
    }

    if (transforms[i].operation === 'clear') {
      for (const prop in state) {
        delete state[prop];
      }
    }
  }
}

module.exports = transformState;
