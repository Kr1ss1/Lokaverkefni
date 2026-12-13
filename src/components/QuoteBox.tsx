import { RefreshCw } from "lucide-react";
import { useFetch } from "../hooks/Fetch";
import type { Quote } from "../types/types";
import Button from "./Button";

export default function QuoteBox() {
  const { data, loading, error, reload } = useFetch<Quote>("https://dummyjson.com/quotes/random");

  return (
    <div className="quote-box">
      {loading && <p>Sæki tilvitnun...</p>}
      {!loading && (error || !data) && <p>Ekki tókst að sækja tilvitnun.</p>}
      {!loading && data && (
        <blockquote className="quote">
          <p>„{data.quote}“</p>
          <footer>– {data.author}</footer>
        </blockquote>
      )}
      <Button onClick={reload} disabled={loading}>
        <RefreshCw size={16} aria-hidden="true" /> Ný tilvitnun
      </Button>
    </div>
  );
}
