// Table.jsx
import React, { useState } from "react";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import TablePagination from "./TablePagination";
import styles from "./Table.module.scss";
import { useTable } from "./TableProvider";

export default function Table({ columns }) {

    const { state, dispatch } = useTable();

    const [filterConfig, setFilterConfig] = useState({});

    const handleApplyFilter = () => {   
        dispatch({ type: "SET_FILTER", payload: filterConfig })
    }

  return (
    <div className={styles.wrapper}>
        <div className={styles.filter}>
            <input value={filterConfig.search} onChange={(e) => setFilterConfig(p => ({...p, search: e.target.value}))} placeholder="Filter" />
            <select value={state.filters.filterBy} onChange={(e) => setFilterConfig(p => ({...p, filterBy: e.target.value}))}>
                {columns.map((option) => {
                    return (<option key={option.key} value={option.key} >{option.label}</option>)
                })}
            </select>
            <button onClick={handleApplyFilter}>Apply Filter</button>
        </div>
      <table className={styles.table}>
        <TableHeader columns={columns} />
        <TableBody columns={columns} />
      </table>

      <TablePagination />
    </div>
  );
}
