'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  for (let i = 0; i < transforms.length; i++) {
    switch (transforms[i].operation) {
      case 'addProperties' :
        Object.assign(state, transforms[i].properties);
        break;
      case 'removeProperties' :
        transforms[i].properties.forEach(key => delete state[key]);
        break;
      case 'clear' :
        Object.keys(state).forEach(key => delete state[key]);
        break;
    }
  }

  return state;
}

module.exports = transformState;
