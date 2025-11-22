// export function convertFlatToTree(data, groupKeys, valueMapper) {
//     const build = (rows, level) => {
//       if (level >= groupKeys.length) {
//         return rows.map((item) => ({
//           id: `leaf-${item.id}`,
//           label: item[groupKeys[level - 1]],
//           values: valueMapper(item),
//           children: []
//         }));
//       }
  
//       const key = groupKeys[level];
//       const groups = rows.reduce((acc, r) => {
//         const val = r[key] ?? "Unknown";
//         if (!acc[val]) acc[val] = [];
//         acc[val].push(r);
//         return acc;
//       }, {});
  
//       return Object.entries(groups).map(([val, childRows]) => ({
//         id: `${key}-${val}`,
//         label: val,
//         values: new Array(valueMapper(rows[0]).length).fill("-"),
//         children: build(childRows, level + 1)
//       }));
//     };
  
//     return build(data, 0);
//   }
  
export function convertFlatToTree(data, groupKeys, valueMapper, aggregateMapper) {
    const build = (rows, level) => {
      // ---- LEAF LEVEL ----
      if (level >= groupKeys.length) {
        return rows.map((item) => ({
          id: `leaf-${item.id}`,
          label: item[groupKeys[level - 1]],
          values: valueMapper(item),
          children: []
        }));
      }
  
      // ---- GROUPING ----
      const key = groupKeys[level];
      const grouped = rows.reduce((acc, row) => {
        const val = row[key] ?? "Unknown";
        if (!acc[val]) acc[val] = [];
        acc[val].push(row);
        return acc;
      }, {});
  
      // ---- BUILD GROUP NODES ----
      return Object.entries(grouped).map(([groupValue, groupRows]) => {
        const childNodes = build(groupRows, level + 1);
  
        const aggregatedValues = aggregateMapper
          ? aggregateMapper(groupRows)
          : new Array(valueMapper(rows[0]).length).fill("-");
  
        return {
          id: `${key}-${groupValue}`,
          label: groupValue,
          values: aggregatedValues,
          children: childNodes
        };
      });
    };
  
    return build(data, 0);
  }
  