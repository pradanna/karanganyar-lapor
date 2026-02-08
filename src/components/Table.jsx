import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Table = ({
  columns,
  data,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  totalItems,
  itemsPerPage,
  startIndex,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col overflow-hidden">
      {/* 1. Bagian Tabel */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white text-slate-800 border-b border-slate-100">
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className="px-6 py-5 text-sm font-bold whitespace-nowrap"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.length > 0 ? (
              data.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="hover:bg-slate-50 transition duration-150 group"
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={colIdx}
                      className="px-6 py-5 text-sm text-slate-600 align-top"
                    >
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-12 text-center text-slate-400"
                >
                  Tidak ada data ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 2. Bagian Footer / Pagination */}
      <div className="px-6 py-4 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between bg-white gap-4">
        <span className="text-sm text-slate-500">
          Menampilkan{" "}
          <b>
            {startIndex + 1}-{Math.min(startIndex + itemsPerPage, totalItems)}
          </b>{" "}
          dari <b>{totalItems}</b> keluhan
        </span>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 text-sm border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50 text-slate-600 font-medium"
          >
            Previous
          </button>

          <div className="px-3 py-1 text-sm bg-slate-100 text-slate-700 font-bold rounded">
            {currentPage}
          </div>

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 text-sm border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50 text-slate-600 font-medium"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;
