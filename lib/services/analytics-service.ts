// file: lib/services/analytics-service.ts

export async function trackEvent(eventType: string, eventData?: Record<string, any>, pageUrl?: string) {
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event_type: eventType, event_data: eventData, page_url: pageUrl || (typeof window !== 'undefined' ? window.location.pathname : '') }),
    });
  } catch {
    // Silently fail for analytics
  }
}

export function trackPageView(url: string) {
  return trackEvent('page_view', { url }, url);
}

export function trackPostView(postId: string, postType: string) {
  return trackEvent('post_view', { post_id: postId, post_type: postType });
}

export function trackSearch(query: string, resultsCount: number) {
  return trackEvent('search', { query, results_count: resultsCount });
}

export function trackSavePost(postId: string) {
  return trackEvent('save_post', { post_id: postId });
}

export function trackApplyClick(postId: string, postType: string) {
  return trackEvent('apply_click', { post_id: postId, post_type: postType });
}
