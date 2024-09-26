'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (let i = 0; i < transforms.length; i++) {
    switch (transforms[i].operation) {
      case 'addProperties':
        for (const key in transforms[i].properties) {
          state[key] = transforms[i].properties[key];
        }
        break;
      case 'clear':
        for (const key in state) {
          delete state[key];
        }
        break;
      case 'removeProperties':
        for (let j = 0; j < transforms[i].properties.length; j++) {
          delete state[transforms[i].properties[j]];
        }
        break;
    }
  }

  return state;
}

module.exports = transformState;
