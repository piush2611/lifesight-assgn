import React from "react";
import { useTable } from "./TableProvider";
import styles from "./GroupRow.module.scss";

export default function GroupRow({ node, level, columns }) {
  const { state, dispatch } = useTable();
  const expanded = !!state.expanded[node.id];

  const toggle = () => {
    if (!node.children?.length) return;
    dispatch({ type: "TOGGLE_GROUP", payload: node.id });
  };

  return (
    <>
      <tr className={styles.row}>
        <td
          onClick={toggle}
          style={{ paddingLeft: level * 20 }}
          className={styles.category}
        >
          {node.children?.length > 0 && (<>
            <span className={styles.arrow}>
              {expanded ? "▾" : "▸"}
              <span className={styles.label}>{node.label}</span>
            </span>
              </>
          )}
        </td>

        {node.values.map((v, i) => (
          <td key={i} className={styles.cell}>
            {v}
          </td>
        ))}
      </tr>

      {expanded &&
        node.children?.map((c) => (
          <GroupRow
            key={c.id}
            node={c}
            level={level + 1}
            columns={columns}
          />
        ))}
    </>
  );
}
