"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const useQueryParams = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const pathname = usePathname();

  // const pathname = window.location.pathname;

  // Get the value of a specific query parameter from URL
  const getQueryParam = (param: string) => {
    return searchParams.get(param);
  };

  // Update or add a query parameter in the URL
  const addQueryParam = (name: string, value: string, replace?: boolean) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    current.set(name, value);

    const search = current.toString();
    const query = search ? `?${search}` : "";

    if (replace) {
      router.replace(`${window.location.pathname}${query}`);
    } else {
      router.push(`${window.location.pathname}${query}`);
    }
  };

  const setQueryParams = (
    params: Record<string, string | null>,
    replace?: boolean
  ) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    Object.entries(params).forEach(([key, value]) => {
      if (value === null) {
        current.delete(key);
      } else {
        current.set(key, value);
      }
    });

    const search = current.toString();
    const query = search ? `?${search}` : "";
    // const pathname = window.location.pathname;

    if (replace) {
      router.replace(`${pathname}${query}`);
    } else {
      router.push(`${pathname}${query}`);
    }
  };

  // Remove a query parameter from the URL
  const removeQueryParam = (name: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    current.delete(name);

    const search = current.toString();
    const query = search ? `?${search}` : "";

    router.replace(`${window.location.pathname}${query}`);
  };

  // Get the current path with query parameters
  const getPathWithQueryParams = () => {
    const search = searchParams.toString();
    return `${window.location.pathname}${search ? `?${search}` : ""}`;
  };

  return {
    getQueryParam,
    addQueryParam,
    removeQueryParam,
    getPathWithQueryParams,
    setQueryParams,
  };
};

export default useQueryParams;
