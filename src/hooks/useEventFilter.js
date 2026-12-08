import { useMemo } from "react";
import { useSearchParams } from "react-router";

export function useEventFilter() {
  const [searchParams, setSearchParam] = useSearchParams();

  const isPaidParam = searchParams.get("isPaid");
  const filters = useMemo(() => {
    return {
      format: searchParams.get("format") || "",
      isPaid:
        isPaidParam === "true" ? true : isPaidParam === "false" ? false : "",
      category: searchParams.get("category") || "",
      search: searchParams.get("search") || "",
      city: searchParams.get("city") || "All",
      sort: searchParams.get("sort") || "sartDate",
      order: searchParams.get("order") || "asc",
      startDate: searchParams.get("startDate") || null,
      endDate: searchParams.get("endDate") || null,
    };
  }, [searchParams]);
  function updateParams(updates) {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, val]) => {
      if (val !== undefined && val !== "" && val !== null) {
        params.set(key, String(val));
      } else {
        params.delete(key);
      }
    });
    setSearchParam(params);
  }
  function apiQueryString() {
    const params = new URLSearchParams(searchParams);

    // if (filters.format) {
    //   params.set("format", filters.format);
    // }
    //  if (filters.category) {
    //    params.set("category", filters.category);
    //  }
    // if (filters.isPaid !== "") {
    //   params.set("isPaid", String(filters.isPaid));
    // }
    return params.toString();
  }
  function resetFilters(){
    setSearchParam(new URLSearchParams())
  }
  const handleReset = useMemo(() => {
    return Boolean(
      filters.search ||
      filters.category ||
      filters.city !== "All" ||
      filters.format ||
      filters.isPaid !=="" ||
      filters.order !== "asc" 
      ||
      filters.sort !== "sartDate"
    );
  }, [filters]);

  return {
    updateParams,
    searchParams,
    apiQueryString,
    resetFilters,
    filters,
    handleReset,
  };
}
