import React from "react";
import { useTable } from "./TableProvider";
import styles from "./Pagination.module.scss";

export default function TablePagination() {
  const { state, dispatch } = useTable();
  const totalItems = state.data.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / state.pageSize));

  return (
    <div className={styles.pagination}>
      <button
        className={styles.btn}
        onClick={() => dispatch({ type: "SET_PAGE", payload: 1 })}
        disabled={state.page === 1}
      >
        «
      </button>

      <button
        className={styles.btn}
        onClick={() =>
          dispatch({ type: "SET_PAGE", payload: Math.max(1, state.page - 1) })
        }
        disabled={state.page === 1}
      >
        ‹
      </button>

      <span className={styles.info}>
        Page {state.page} <span className={styles.sep}>/</span> {totalPages}
      </span>

      <button
        className={styles.btn}
        onClick={() =>
          dispatch({
            type: "SET_PAGE",
            payload: Math.min(totalPages, state.page + 1)
          })
        }
        disabled={state.page === totalPages}
      >
        ›
      </button>

      <button
        className={styles.btn}
        onClick={() => dispatch({ type: "SET_PAGE", payload: totalPages })}
        disabled={state.page === totalPages}
      >
        »
      </button>

      <select
        className={styles.select}
        value={state.pageSize}
        onChange={(e) =>
          dispatch({
            type: "SET_PAGE_SIZE",
            payload: Number(e.target.value)
          })
        }
      >
        <option value={2}>2</option>
        <option value={5}>5</option>
      </select>
    </div>
  );
}
