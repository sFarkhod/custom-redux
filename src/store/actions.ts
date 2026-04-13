import { ADD_USER, DELETE_USER, UPDATE_USER } from "./constants";
import { store } from "./store";

export const addUser = (user: any) =>
  store.dispatch({ type: ADD_USER, payload: user });

export const deleteUser = (id: any) =>
  store.dispatch({ type: DELETE_USER, payload: id });

export const updateUser = (user: any) =>
  store.dispatch({ type: UPDATE_USER, payload: user });