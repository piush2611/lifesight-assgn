import React from "react";
import { useTable } from "./TableProvider";
import styles from "./TableHeader.module.scss";

export default function TableHeader({ columns }) {
  const { state, dispatch } = useTable();

  const handleSort = (col) => {
    if (!col.enableSort) return;

    const prev = state.sort;
    const dir =
      prev && prev.key === col.key && prev.dir === "asc" ? "desc" : "asc";
    console.log({ col, dir  });
    dispatch({ type: "SET_SORT", payload: { key: col.key, dir } });
  };

  return (
    <thead className={styles.header}>
      <tr>
        <th className={styles.category}>Category</th>

        {columns.map((col) => {
          const activeSort = state.sort?.key === col.key;
          const activeFilter = state.filters[col.key];

          return (
            <th
              key={col.key}
              onClick={() => handleSort(col)}
              className={styles.col}
            >
              <span>{col.label}</span>

              <span className={styles.icons}>
                {(activeSort || col.enableSort) && (
                  <em>{state.sort?.dir === "asc" ? "▲" : "▼"}</em>
                )}

                {activeFilter && <em className={styles.filterDot}></em>}
              </span>
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
