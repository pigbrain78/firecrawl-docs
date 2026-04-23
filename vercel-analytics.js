/**
 * Vercel Web Analytics
 * 
 * This script integrates Vercel Web Analytics into the documentation site.
 * It uses the Web Vitals library to track Core Web Vitals and page views.
 * 
 * For more information, see: https://vercel.com/docs/analytics
 */

(function() {
  'use strict';

  // Check if we're in a browser environment
  if (typeof window === 'undefined') return;

  // Vercel Analytics tracking script
  // This is the standalone script version that doesn't require npm packages
  
  const VERCEL_ANALYTICS_ID = window.location.hostname.includes('vercel.app') || 
                               window.location.hostname.includes('.vercel.app') ? 
                               'auto' : null;

  // Function to send analytics events
  function sendAnalyticsEvent(event) {
    if (!VERCEL_ANALYTICS_ID) return;
    
    const endpoint = '/_vercel/insights/view';
    
    // Prepare the payload
    const payload = {
      url: window.location.href,
      referrer: document.referrer,
      event: event
    };

    // Send using sendBeacon if available, fallback to fetch
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon(endpoint, blob);
    } else {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(function() {
        // Silently fail
      });
    }
  }

  // Track page views
  function trackPageView() {
    sendAnalyticsEvent({
      type: 'pageview',
      timestamp: Date.now()
    });
  }

  // Initialize analytics on page load
  if (document.readyState === 'complete') {
    trackPageView();
  } else {
    window.addEventListener('load', trackPageView);
  }

  // Track page views for single-page applications
  let lastPath = window.location.pathname;
  const observer = new MutationObserver(function() {
    if (window.location.pathname !== lastPath) {
      lastPath = window.location.pathname;
      trackPageView();
    }
  });

  // Start observing
  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  } else {
    document.addEventListener('DOMContentLoaded', function() {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    });
  }

  // Track Web Vitals (optional but recommended)
  // Lightweight implementation of key metrics
  function trackWebVitals() {
    // CLS - Cumulative Layout Shift
    if ('PerformanceObserver' in window && 'LayoutShift' in window) {
      try {
        let clsValue = 0;
        const clsObserver = new PerformanceObserver(function(list) {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
            }
          }
        });
        clsObserver.observe({ type: 'layout-shift', buffered: true });
        
        window.addEventListener('visibilitychange', function() {
          if (document.visibilityState === 'hidden') {
            sendAnalyticsEvent({
              type: 'web-vital',
              name: 'CLS',
              value: clsValue,
              timestamp: Date.now()
            });
          }
        });
      } catch (e) {
        // Silently fail
      }
    }

    // FCP - First Contentful Paint
    if ('PerformanceObserver' in window) {
      try {
        const fcpObserver = new PerformanceObserver(function(list) {
          for (const entry of list.getEntries()) {
            if (entry.name === 'first-contentful-paint') {
              sendAnalyticsEvent({
                type: 'web-vital',
                name: 'FCP',
                value: entry.startTime,
                timestamp: Date.now()
              });
              fcpObserver.disconnect();
            }
          }
        });
        fcpObserver.observe({ type: 'paint', buffered: true });
      } catch (e) {
        // Silently fail
      }
    }

    // LCP - Largest Contentful Paint
    if ('PerformanceObserver' in window && 'LargestContentfulPaint' in window) {
      try {
        let lcpValue = 0;
        const lcpObserver = new PerformanceObserver(function(list) {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          lcpValue = lastEntry.startTime;
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
        
        window.addEventListener('visibilitychange', function() {
          if (document.visibilityState === 'hidden' && lcpValue) {
            sendAnalyticsEvent({
              type: 'web-vital',
              name: 'LCP',
              value: lcpValue,
              timestamp: Date.now()
            });
          }
        });
      } catch (e) {
        // Silently fail
      }
    }
  }

  // Initialize Web Vitals tracking
  trackWebVitals();

  // Expose a global function to manually track events if needed
  window.vercelAnalytics = {
    track: function(eventName, properties) {
      sendAnalyticsEvent({
        type: 'event',
        name: eventName,
        properties: properties || {},
        timestamp: Date.now()
      });
    }
  };

})();
