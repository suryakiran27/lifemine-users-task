import {
    useReactTable,
    type ColumnDef,
    flexRender,
    getCoreRowModel,
} from "@tanstack/react-table";

interface CommonTableProps<T extends object> {
    data: T[];
    columns: ColumnDef<T>[];
}

export const CommonTable = <T extends object>({ data, columns }: CommonTableProps<T>) => {
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <div className="p-4">
            <table className="min-w-full rounded-md">
                <thead className="bg-gray-100 border-shoadow">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th key={header.id} className="p-2 text-left">
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(header.column.columnDef.header, header.getContext())}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>

                <tbody>
                    {table.getRowModel().rows.map((row) => (
                        <tr key={row.id} className={`bg-white shadow-md hover:shadow-lg transition-shadow duration-300 
              rounded-2xl cursor-pointer`}>
                            {row.getVisibleCells().map((cell) => (
                                <td key={cell.id} className="p-2">
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
