import { useState, useMemo } from 'react';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  emptyMessage?: string;
}

export function DataTable<T extends { [key: string]: any }>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
  emptyMessage = "No data",
}: DataTableProps<T>) {
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  const sortedData = useMemo(() => {
    if (!sortColumn) return data;
    const col = columns.find(c => c.key === sortColumn);
    if (!col) return data;
    return [...data].sort((a, b) => {
      const aVal = a[col.dataIndex];
      const bVal = b[col.dataIndex];
      if (aVal < bVal) return sortAsc ? -1 : 1;
      if (aVal > bVal) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [sortColumn, sortAsc, data, columns]);

  const handleSelectRow = (idx: number) => {
    let next = new Set(selectedRows);
    if (selectedRows.has(idx)) next.delete(idx);
    else next.add(idx);
    setSelectedRows(next);
    if (onRowSelect) {
      onRowSelect(Array.from(next).map(i => sortedData[i]));
    }
  };

  const handleSort = (key: string) => {
    if (sortColumn === key) setSortAsc((asc) => !asc);
    else {
      setSortColumn(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="rounded border border-gray-200 overflow-x-auto min-w-[300px]">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-50">
          <tr>
            {selectable && <th className="px-2 py-2"></th>}
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-2 py-2 text-left cursor-pointer select-none"
                aria-sort={sortColumn === col.key ? (sortAsc ? "ascending" : "descending") : "none"}
                onClick={() => col.sortable && handleSort(col.key)}
                scope="col"
              >
                {col.title}{" "}
                {col.sortable && (
                  <span>
                    {sortColumn === col.key
                      ? sortAsc ? "▲" : "▼"
                      : "⬍"}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="text-center p-4">Loading...</td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="text-center p-4">{emptyMessage}</td>
            </tr>
          ) : (
            sortedData.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-100 transition">
                {selectable && (
                  <td>
                    <input
                      type="checkbox"
                      aria-label="Select row"
                      checked={selectedRows.has(idx)}
                      onChange={() => handleSelectRow(idx)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="px-2 py-2">
                    {String(row[col.dataIndex] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
