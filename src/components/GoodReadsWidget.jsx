import { useEffect, useRef } from 'react';

export default function GoodreadsWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src =
      "https://www.goodreads.com/review/grid_widget/166486972.Koleton's%20bookshelf:%20read?cover_size=small&hide_link=true&hide_title=true&num_books=39&order=d&shelf=read&sort=date_read&widget_id=1796611714";
    script.type = 'text/javascript';
    script.async = true;

    const container = containerRef.current;
    if (container) {
      container.appendChild(script);
    }

    // Cleanup on unmount (prevents duplicate scripts in React Strict Mode)
    return () => {
      if (container && container.contains(script)) {
        container.removeChild(script);
      }
    };
  }, []);

  return (
    <div ref={containerRef}>
      <style>{`
        .gr_grid_container {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .gr_grid_book_container {
          width: 42px;
          height: 63px;
          overflow: hidden;
        }
      `}</style>

      {/* Goodreads' script targets this exact ID and replaces its contents */}
      <div id="gr_grid_widget_1796611714">
        <div className="gr_grid_container">Loading books...</div>
      </div>
    </div>
  );
}
