import React, { useState, useMemo } from 'react';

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
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T;
    direction: 'asc' | 'desc';
  } | null>(null);

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    if (sortConfig?.key === col.dataIndex) {
      setSortConfig({
        key: col.dataIndex,
        direction: sortConfig.direction === 'asc' ? 'desc' : 'asc',
      });
    } else {
      setSortConfig({ key: col.dataIndex, direction: 'asc' });
    }
  };

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortConfig.direction === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return sortConfig.direction === 'asc'
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });
  }, [data, sortConfig]);

  const handleSelect = (id: string | number) => {
    const updated = selectedIds.includes(id)
      ? selectedIds.filter((sid) => sid !== id)
      : [...selectedIds, id];
    setSelectedIds(updated);
    if (onRowSelect) {
      onRowSelect(data.filter((row) => updated.includes(row.id)));
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-[600px] border border-gray-300 rounded-lg shadow-md mx-auto">
        <thead>
          <tr className="bg-gradient-to-r from-purple-400 to-pink-400 text-white">
            {selectable && <th className="px-4 py-2"></th>}
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 cursor-pointer hover:bg-purple-600 transition-colors"
                onClick={() => handleSort(col)}
              >
                <div className="flex justify-between items-center select-none">
                  {col.title}
                  {col.sortable &&
                    (sortConfig?.key === col.dataIndex
                      ? sortConfig.direction === 'asc'
                        ? '▲'
                        : '▼'
                      : '↕')}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="text-center py-4 animate-pulse text-gray-600">
                Loading...
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="text-center py-4 text-gray-600">
                No data available
              </td>
            </tr>
          ) : (
            sortedData.map((row) => (
              <tr
                key={row.id}
                className={`border-t border-gray-200 transition-colors duration-300 ${
                  selectedIds.includes(row.id)
                    ? 'bg-purple-100 hover:bg-purple-200'
                    : 'bg-white hover:bg-gray-100'
                }`}
              >
                {selectable && (
                  <td className="px-4 py-2 text-center border-r border-gray-200">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(row.id)}
                      onChange={() => handleSelect(row.id)}
                      className="accent-purple-600"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-2 border-r border-gray-200">
                    {row[col.dataIndex] as React.ReactNode}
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
