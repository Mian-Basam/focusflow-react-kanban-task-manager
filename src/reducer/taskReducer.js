export function taskReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
          status: "todo",
        },
      ];

    case "DELETE":
      return state.filter((t) => t.id !== action.payload);

    case "TOGGLE":
      return state.map((t) =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      );

    case "MOVE":
        return state.map((t) =>
            t.id === action.payload.id
            ? {
                ...t,
                status: action.payload.status,
                completed: action.payload.status === "done", // ✅ FIX
                }
            : t
        );
    default:
      return state;
  }
}