import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { Download, SlidersHorizontal, Search, X } from 'lucide-react';
import { Table as ReactTable } from '@tanstack/react-table';
import { exportTableData } from '@/lib/utils';

interface DataTableToolbarProps<TData> {
  table: ReactTable<TData>;
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
}

export function DataTableToolbar<TData>({
  table,
  globalFilter,
  setGlobalFilter,
}: DataTableToolbarProps<TData>) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-4">
      <div className="relative w-full sm:w-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Filter records..."
          className="h-10 w-full sm:w-[350px] pl-10 pr-9 bg-background border-muted-foreground/20 focus-visible:ring-primary/30"
          value={globalFilter ?? ''}
          onChange={(e) => setGlobalFilter(e.target.value)}
        />
        {globalFilter && (
          <button
            onClick={() => setGlobalFilter('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 rounded-full hover:bg-muted transition-all"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-10 px-4 ml-auto sm:ml-0 gap-2.5 text-xs font-semibold border-muted-foreground/20 hover:bg-muted/50"
            >
              <Download className="h-4 w-4 opacity-70" />
              <span className="hidden sm:inline-block">Export Data</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[180px]">
            <DropdownMenuItem
              onClick={() =>
                exportTableData(table.getFilteredRowModel().rows, 'csv')
              }
              className="gap-2 cursor-pointer py-2"
            >
              Download CSV
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                exportTableData(table.getFilteredRowModel().rows, 'excel')
              }
              className="gap-2 cursor-pointer py-2"
            >
              Download Excel
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-10 px-4 gap-2.5 text-xs font-semibold border-muted-foreground/20 hover:bg-muted/50"
            >
              <SlidersHorizontal className="h-4 w-4 opacity-70" />
              <span className="hidden sm:inline-block">View Options</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px]">
            <DropdownMenuLabel className="text-xs font-bold px-3 py-2">Toggle Columns</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-[300px] overflow-y-auto p-1">
              {table
                .getAllColumns()
                .filter((c) => c.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize cursor-pointer py-2"
                      checked={column.getIsVisible()}
                      onCheckedChange={(v) => column.toggleVisibility(!!v)}
                    >
                      {column.id.replace(/_/g, ' ')}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
