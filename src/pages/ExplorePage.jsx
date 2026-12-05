import Skeleton from "@/components/common/Skeleton";
import EventCard from "@/components/events/EventCard";
import EventFilterBar from "@/components/events/EventFilterBar";
import api from "@/lib/axios";
import { setFormat, setIsPaid } from "@/store/slices/filterSlice";
import { Bookmark, MapPin, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router";

export default function ExplorePage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    hasMore: true,
  });

  const filters = useSelector((state) => state.filters);
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const activeRequestId = useRef(0);

  async function fetchEvent(page = 1, append = false) {
    const thsRequestId = ++activeRequestId.current;
    if (page === 1) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }
    const params = new URLSearchParams();
    params.set("page", page);
    if (filters.format) {
      params.set("format", filters.format);
    }
    if (filters.isPaid !== "") {
      params.set("isPaid", String(filters.isPaid));
    }
    try {
      const { data: events, pagination } = await api.get(
        `/api/events?${params.toString()}`,
      );
      if (thsRequestId != activeRequestId.current) {
        return;
      }

      if (append) {
        setEvents((prev) => [...prev, ...events]);
      } else {
        setEvents(events);
      }
      setPagination(pagination);
    } catch (error) {}
    setIsLoading(false);
    setIsLoadingMore(false);
  }
  useEffect(() => {
    const urlFormat = searchParams.get("format");
    const urlIsPaid = searchParams.get("isPaid");

    if (urlFormat) {
      dispatch(setFormat(urlFormat));
    } else {
      dispatch(setFormat(""));
    }

    if (urlIsPaid !=="" && urlIsPaid!==null) {
      dispatch(setIsPaid(urlIsPaid === "true" ? true : false));
    } else {
      dispatch(setIsPaid(""));
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    fetchEvent(1,false);
  }, [filters.format,filters.isPaid]);

  const { ref: observerRef, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView && pagination.hasMore && !isLoading && !isLoadingMore) {
      let timer = setTimeout(() => {
        fetchEvent(pagination.page + 1, true);
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-4 pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight">
          Explore Curated Gatherings
        </h1>
        <p className="text-sm text-stone-600">
          Discover summits, masterclasses, acoustic shows, and retreats across
          India
        </p>
      </div>

      <EventFilterBar />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-500 pt-2 border-b border-[#EBE8DF] pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span>
            Showing <strong className="text-stone-800">{events.length}</strong>{" "}
            events of {pagination.total}
          </span>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-[#C2410C] border border-orange-200">
            <span>
              <MapPin className="w-3 h-3" />
            </span>
            <span>City: Bengaluru</span>
            <button
              type="button"
              className="hover:text-rose-700 ml-0.5 cursor-pointer"
              aria-label="Remove city filter"
            >
              <X className="w-3 h-3" />
            </button>
          </span>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-800 border border-stone-200">
            <span className="text-[#E65100]">
              <Bookmark className="w-3 h-3" />
            </span>
            <span>Category: Technology & AI</span>
            <button
              type="button"
              className="hover:text-rose-700 ml-0.5 cursor-pointer"
              aria-label="Remove category filter"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        </div>
      </div>

      <div className="space-y-10">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {events.map((e) => (
              <EventCard key={e.id || e._id} event={e} />
            ))}
          </div>
        )}{" "}
        <div ref={observerRef} className="py-6 flex justify-center "></div>
        {pagination.hasMore && (
          <div className="text-center flex gap-2 items-center justify-center ">
            <p className="w-4 h-4 border-2 border-[#E65100] rounded-full border-t-transparent animate-spin"></p>
            <p> Unfolding more community gatherings... </p>
          </div>
        )}
      </div>
    </div>
  );
}
