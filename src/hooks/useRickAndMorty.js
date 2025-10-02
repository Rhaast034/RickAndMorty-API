import { useCallback, useEffect, useMemo, useState } from "react";

const API_BASE = "https://rickandmortyapi.com/api/character";

export function useRickAndMorty() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    status: "",
    species: "",
    gender: "",
  });

  // Debounce searchTerm before triggering API calls
  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(searchTerm.trim()), 350);
    return () => clearTimeout(id);
  }, [searchTerm]);

  const buildUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("name", debouncedSearch);
    if (filters.status) params.set("status", filters.status);
    if (filters.species) params.set("species", filters.species);
    if (filters.gender) params.set("gender", filters.gender);
    params.set("page", String(page));
    return `${API_BASE}?${params.toString()}`;
  }, [debouncedSearch, filters, page]);

  const fetchCharacters = useCallback(
    async (signal) => {
      setLoading(true);
      setError(null);
      try {
        const url = buildUrl();
        const res = await fetch(url, { signal });
        if (!res.ok) {
          // API returns 404 when no results match
          if (res.status === 404) {
            setCharacters([]);
            setTotalPages(1);
          } else {
            throw new Error(`Error ${res.status}`);
          }
        } else {
          const data = await res.json();
          setCharacters(data.results || []);
          setTotalPages(data.info?.pages || 1);
        }
      } catch (err) {
        if (err.name === "AbortError") return; // fetch canceled
        setError(err.message || "Error fetching characters");
      } finally {
        setLoading(false);
      }
    },
    [buildUrl]
  );

  // Effect: fetch when page, debouncedSearch or filters change
  useEffect(() => {
    const controller = new AbortController();
    fetchCharacters(controller.signal);
    return () => controller.abort();
  }, [fetchCharacters]);

  // filteredCharacters derived from API results and search/filter state
  const filteredCharacters = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return characters.filter((ch) => {
      if (q && !ch.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [debouncedSearch, characters]);

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    // reset to first page when filters change
    setPage(1);
  };

  const refetch = () => {
    const controller = new AbortController();
    fetchCharacters(controller.signal);
  };

  return {
    characters,
    filteredCharacters,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    selectedCharacter,
    setSelectedCharacter,
    page,
    setPage,
    totalPages,
    filters,
    handleFilterChange,
    refetch,
  };
}
