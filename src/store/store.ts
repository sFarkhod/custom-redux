import { createStore } from "./create-store";
import reducer, { initialState } from "./reducer";

export const store = createStore(reducer, initialState);
