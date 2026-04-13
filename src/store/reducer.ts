import { ADD_USER, DELETE_USER, UPDATE_USER } from "./constants";

export const initialState: { users: any[] } = {
  users: [],
};

function reducer(
  state = initialState,
  action: { type: any; payload: { id: any } },
) {
  switch (action.type) {
    case ADD_USER:
      return {
        ...state,
        users: [...state.users, action.payload],
      };

    case DELETE_USER:
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
      };

    case UPDATE_USER:
      return {
        ...state,
        users: state.users.map((u) =>
          u.id === action.payload.id ? action.payload : u,
        ),
      };

    default:
      return state;
  }
}

export default reducer;
