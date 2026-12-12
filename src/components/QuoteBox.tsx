import { useFetch } from "../hooks/Fetch";
import type { Quote } from "../types/types";

export default function QuoteBox() {
  const { data, loading, error } = useFetch<Quote>("https://dummyjson.com/quotes/random");

  if (loading) return <p>Sæki tilvitnun...</p>;
  if (error || !data) return <p>Ekki tókst að sækja tilvitnun.</p>;

  return (
    <blockquote>
      <p>„{data.quote}“</p>
      <p>– {data.author}</p>
    </blockquote>
  );
}
