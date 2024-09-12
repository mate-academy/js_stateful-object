'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 */
function transformState(state, actions) {
  // write code here
  let objectTransforms = {};

  for (const transform of transforms) {
    objectTransforms = {
      objectTransforms,
      ...transform,
    };

    switch (objectTransforms.operation) {
      case 'addProperties':
        for (const key in objectTransforms.properties) {
          state[key] = objectTransforms.properties[key];
        }

        break;
      case 'removeProperties':
        for (const property of objectTransforms.properties) {
          if (state.hasOwnProperty(property)) {
            delete state[property];
          }
        }

        break;
      case 'clear':
        for (const key in state) {
          delete state[key];
        }
        break;
      default :
        break;
    }
  }

  return state;
}

module.exports = transformState;
