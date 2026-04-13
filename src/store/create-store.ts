type Action = {
  type: string;
  payload?: any;
};

export function createStore(
  reducer: (state: any, actions: any) => any,
  initialState: any,
) {
  let state = initialState;
  let listeners: any[] = [];

  const getState = () => state;

  const dispatch = (action: Action) => {
    state = reducer(state, action);

    listeners.forEach((listener) => listener());
  };

  const subscribe = (listener: any) => {
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  };

  dispatch({ type: "@@INIT" });

  return { getState, dispatch, subscribe };
}
