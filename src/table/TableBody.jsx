// TableBody.jsx
import React, { useMemo } from "react";
import { useTable } from "./TableProvider";
import GroupRow from "./GroupRow";

export default function TableBody({ columns }) {
  const { state } = useTable();
    console.log({state}, 'state');

    const startIndex = (state.page - 1) * state.pageSize;
    const pageItems = state.data?.slice(startIndex, startIndex + state.pageSize);
  // Filtering
  const filtered = useMemo(() => {
    return pageItems.filter((row) => {
      return Object.entries(state.filters).every(([key, val]) => {
        if (!val) return true;
        return String(row[key]).toLowerCase().includes(val.toLowerCase());
      });
    });
  }, [pageItems, state.filters]);

  // Sorting
  const sorted = useMemo(() => {
    if (!state.sort) return filtered;

    const { key, dir } = state.sort;

    return [...filtered].sort((a, b) =>
      dir === "asc" ? (a[key] > b[key] ? 1 : -1) : a[key] < b[key] ? 1 : -1
    );
  }, [filtered, state.sort]);

  return (
    <tbody>
      {sorted.map((node) => (
        <GroupRow
          key={node.id}
          node={node}
          level={0}
          columns={columns}
        />
      ))}
    </tbody>
  );
}
