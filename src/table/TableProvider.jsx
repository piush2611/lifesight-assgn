// TableContext.jsx
import React, { createContext, useContext, useReducer } from "react";

const TableContext = createContext(null);
export const useTable = () => useContext(TableContext);

const reducer = (s, a) => {
  switch (a.type) {
    case "SET_SORT":
      return { ...s, sort: a.payload };

    case "SET_FILTER":
      return { ...s, filters: { ...s.filters, ...a.payload } };

    case "SET_PAGE":
      return { ...s, page: a.payload };

    case "SET_PAGE_SIZE":
      return { ...s, pageSize: a.payload, page: 1 };

    case "TOGGLE_GROUP":
      return {
        ...s,
        expanded: { ...s.expanded, [a.payload]: !s.expanded[a.payload] }
      };

    case "SET_DATA":
      return { ...s, data: a.payload };

    default:
      return s;
  }
};

export function TableProvider({ children, data }) {
  const [state, dispatch] = useReducer(reducer, {
    sort: null,
    filters: {},
    page: 1,
    pageSize: 2,
    expanded: {},
    data
  });

  return (
    <TableContext.Provider value={{ state, dispatch }}>
      {children}
    </TableContext.Provider>
  );
}
