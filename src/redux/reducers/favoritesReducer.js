import { ADD_FAVORITE, REMOVE_FAVORITE } from "../actionTypes";

const initialState = {
  list: []
};

export default function favoritesReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_FAVORITE:
      return {
        ...state,
        list: [...state.list, action.payload],
      };

    case REMOVE_FAVORITE:
      return {
        ...state,
        list: state.list.filter(c => c !== action.payload),
      };

    default:
      return state;
  }
}
