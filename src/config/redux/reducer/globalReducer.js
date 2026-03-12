const initialState = {
  name: "naufal ",
};

const globalReducer = (state = initialState, action) => {
  if (action.type === "UPDATE_NAME") {
    return {
      ...state,
      name: "arib",
    };
  }
  return state;
};

export default globalReducer;
