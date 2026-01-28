'use client';

import { useEffect, useState } from 'react';
import { HtmlContent } from './HtmlContent';
import { Circles } from 'react-loader-spinner';
import { useStore } from '@/store/useStore';

export function Publication4491Content() {
  const { theme } = useStore();
  const isDark = theme === 'dark';
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load the HTML file
    const loadHtmlContent = async () => {
      try {
        setLoading(true);
        // Fetch the HTML file from the public directory or root
        const response = await fetch('/full_guide_p4491.html');
        if (!response.ok) {
          throw new Error(`Failed to load HTML: ${response.statusText}`);
        }
        const html = await response.text();
        // Extract body content (remove html/head tags if present)
        const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
        const content = bodyMatch ? bodyMatch[1] : html;
        setHtmlContent(content);
        setError(null);
      } catch (err) {
        console.error('Error loading HTML content:', err);
        setError(err instanceof Error ? err.message : 'Failed to load content');
      } finally {
        setLoading(false);
      }
    };

    loadHtmlContent();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 sm:py-24">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <Circles
              height={80}
              width={80}
              color={isDark ? "#60a5fa" : "#3b82f6"}
              wrapperStyle={{}}
              wrapperClass=""
              visible={true}
              ariaLabel="circles-loading"
            />
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">Loading publication content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 sm:p-8 text-center">
        <p className="text-red-600 text-sm sm:text-base">Error loading content: {error}</p>
        <p className="text-gray-600 text-xs sm:text-sm mt-2">
          Please ensure the HTML file is available in the public directory.
        </p>
      </div>
    );
  }

  if (!htmlContent) {
    return (
      <div className="text-center py-16 sm:py-24 text-gray-600">
        <p className="text-sm sm:text-base">No content available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200/80 shadow-sm">
      <HtmlContent htmlContent={htmlContent} />
    </div>
  );
}
