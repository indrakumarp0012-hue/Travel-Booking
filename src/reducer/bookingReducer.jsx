export const initialState = {
  bookings: [],
};

export function bookingReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOKING":
      return {
        bookings: [
          ...state.bookings,
          action.payload,
        ],
      };

    case "DELETE_BOOKING":
      return {
        bookings: state.bookings.filter(
          (item) => item.id !== action.payload
        ),
      };

    default:
      return state;
  }
}