const initialState = {
  loading: false,
  rooms: [],
  createdRoom: null,
  error: null,
};

export const roomsReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ROOM_CREATE_REQUEST":
    case "ROOM_LIST_REQUEST":
      return { ...state, loading: true };

    case "ROOM_CREATE_SUCCESS":
      return { ...state, loading: false, createdRoom: action.payload };

    case "ROOM_LIST_SUCCESS":
      return { ...state, loading: false, rooms: action.payload };

    case "ROOM_CREATE_FAIL":
    case "ROOM_LIST_FAIL":
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};