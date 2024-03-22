import { createContext, useReducer } from "react";

const DUMMY_COSTS = [
  { id: "e1", title: "Clothing", amount: 99.99, date: new Date("2024-01-09") },
  { id: "e2", title: "Toy", amount: 49.99, date: new Date("2024-02-23") },
  { id: "e3", title: "Food", amount: 79.99, date: new Date("2024-03-02") },
  {
    id: "e4",
    title: "Grooming",
    amount: 299.99,
    date: new Date("2024-03-19"),
  },
  { id: "e5", title: "Health", amount: 799.99, date: new Date("2024-03-20") },
];

export const ItemsContext = createContext({
  items: [],
  addItem: ({ title, amount, date }) => {},
  removeItem: (id) => {},
  updateItem: (id, { title, amount, date }) => {},
});

function itemsReducer(state, action) {
  switch (action.type) {
    case "ADD":
      const id = new Date().toString() + Math.random().toString();
      return [{ ...action.payload, id: id }, ...state];
    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);
    case "UPDATE":
      const updatableItemIndex = state.findIndex(
        (item) => item.id === action.payload.id
      );
      const updatableItem = state[updatableItemIndex];
      const updatedItem = {
        ...updatableItem,
        ...action.payload.data,
      };
      const updatedItems = [...state];
      updatedItems[updatableItemIndex] = updatedItem;
      return updatedItems;
    default:
      return state;
  }
}

function ItemsProvider({ children }) {
  const [itemsState, dispatch] = useReducer(itemsReducer, DUMMY_COSTS);

  function addItem({ itemData }) {
    dispatch({ type: "ADD", payload: itemData });
  }

  function removeItem(id) {
    dispatch({ type: "REMOVE", payload: id });
  }

  function updateItem(id, itemData) {
    dispatch({ type: "UPDATE", payload: { id: id, data: itemData } });
  }

  const contextValue = {
    items: itemsState,
    addItem: addItem,
    removeItem: removeItem,
    updateItem: updateItem,
  };

  return (
    <ItemsContext.Provider value={contextValue}>
      {children}
    </ItemsContext.Provider>
  );
}

export default ItemsProvider;
