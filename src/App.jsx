// import './App.css'

import { TableProvider, Table, convertFlatToTree } from './table';

import rawData from './3. analytics_results_data.json';

const groupKeys = ["region", "channel"];

const valueMapper = (item) => [
  item.spend,
  item.revenue,
  item.impressions,
  item.clicks,
  item.conversions
];

const aggregateConfig = {
  spend: "sum",
  revenue: "sum",
  impressions: "sum",
  clicks: "sum",
  conversions: "sum"
};


const aggregateMapper = (rows) => {
  const spendSum = rows.reduce((acc, r) => acc + (r.spend || 0), 0);
  const revenueSum = rows.reduce((acc, r) => acc + (r.revenue || 0), 0);
  const impSum = rows.reduce((acc, r) => acc + (r.impressions || 0), 0);
  const clicksSum = rows.reduce((acc, r) => acc + (r.clicks || 0), 0);
  const convSum = rows.reduce((acc, r) => acc + (r.conversions || 0), 0);

  return [
    spendSum.toFixed(2),
    revenueSum.toFixed(2),
    impSum,
    clicksSum,
    convSum
  ];
};

const groupedData = convertFlatToTree(rawData, groupKeys, valueMapper, aggregateMapper);

const columns = [
  { key: "spend", label: "Spend", enableSort: true },
  { key: "revenue", label: "Revenue", enableSort: true },
  { key: "impressions", label: "Impressions" },
  { key: "clicks", label: "Clicks" },
  { key: "conversions", label: "Conversions" }
];


function App() {
  
  return (
    <div style={{ padding: 20, width: '100%', height: '100vh' }}>
      <h2>Hierarchical Grouped Table</h2>

      <TableProvider data={groupedData}>
        <Table columns={columns} />
      </TableProvider>
    </div>
  );
}

export default App
