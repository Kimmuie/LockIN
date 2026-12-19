import { useMemo, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitle } from "@/components/ui/PageTitle";
import { Pagination } from "@/components/ui/Pagination";
import { Select, type SelectOption } from "@/components/ui/Select";

const PAGE_SIZE = 6;

interface Props<T, F extends string> {
  title: string;
  items: readonly T[];
  getKey: (item: T) => string;
  /** Everything the search box should match against. */
  searchText: (item: T) => string;
  filterLabel: string;
  filterOptions: readonly SelectOption<F>[];
  /** The "show everything" option; it must be one of filterOptions. */
  allValue: F;
  matchesFilter: (item: T, filter: F) => boolean;
  searchPlaceholder: string;
  renderItem: (item: T) => ReactNode;
}

export function CatalogPage<T, F extends string>({
  title, items, getKey, searchText, filterLabel, filterOptions, allValue, matchesFilter, searchPlaceholder, renderItem,
}: Props<T, F>) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<F>(allValue);
  const [page, setPage] = useState(1);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => (filter === allValue || matchesFilter(i, filter)) && (!q || searchText(i).toLowerCase().includes(q)));
  }, [items, query, filter, allValue, matchesFilter, searchText]);

  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const from = list.length === 0 ? 0 : (current - 1) * PAGE_SIZE + 1;
  const filtered = query.trim() !== "" || filter !== allValue;

  const clear = () => { setQuery(""); setFilter(allValue); setPage(1); };

  return (
    <div className="mx-auto flex max-w-full flex-col gap-5 px-4 pt-6">
      <PageTitle>{title}</PageTitle>

      <div className="flex items-center gap-3 w-full">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-12 w-full rounded-md border-2 border-line/60 bg-inset pl-10 pr-10 text-[14px] outline-none placeholder:text-faint [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button onClick={() => { setQuery(""); setPage(1); }} aria-label="Clear search" className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded text-muted hover:text-cream">
              <X size={15} />
            </button>
          )}
        </div>
        <Select<F> className="w-60 rounded-md " aria-label={filterLabel} options={filterOptions} value={filter} onChange={(f) => { setFilter(f); setPage(1); }} />
      </div>

      {/* Two rows of height are always reserved, so the page doesn't collapse on few or no results. */}
      <div className="grid grid-cols-3 grid-rows-[repeat(2,minmax(300px,auto))] gap-3">
        {visible.length === 0 ? (
          <div className="col-span-3 row-span-2 grid place-items-center">
            <EmptyState
              title="No results found"
              hint={query.trim() ? <>Nothing matches “{query.trim()}”{filter !== allValue ? " with this filter" : ""}. Check the spelling or try another.</> : "Nothing is available in this category yet."}
            //   action={filtered ? <Button variant="ghost" onClick={clear} className="px-4 py-[7px]">Clear search</Button> : undefined}
              action={undefined}
            />
          </div>
        ) : (
          visible.map((item) => <div key={getKey(item)} className="contents">{renderItem(item)}</div>)
        )}
      </div>

      <div className="flex items-center justify-between border-t border-line pt-3">
        <span className="text-[13px] text-muted">
          {list.length === 0 ? "0 catalog entries" : `${from}-${from + visible.length - 1} of ${list.length} catalog entries`}
        </span>
        <Pagination page={current} pageCount={pageCount} onChange={setPage} />
      </div>
    </div>
  );
}