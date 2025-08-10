// Analytics configuration for sharifventures
export const ANALYTICS_CONFIG = {
  // Vercel Analytics is automatically enabled when deployed to Vercel
  vercel: {
    enabled: process.env.NODE_ENV === 'production',
  },
  
  // Google Analytics - add your GA4 measurement ID here
  googleAnalytics: {
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
    enabled: process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  },
}

// Custom event tracking functions
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  // Vercel Analytics event tracking
  if (typeof window !== 'undefined' && window.va) {
    window.va('track', eventName, parameters)
  }
  
  // Google Analytics event tracking
  if (typeof window !== 'undefined' && window.gtag && ANALYTICS_CONFIG.googleAnalytics.enabled) {
    window.gtag('event', eventName, parameters)
  }
}

// Common events for sharifventures
export const ANALYTICS_EVENTS = {
  // Application events
  APPLICATION_STARTED: 'application_started',
  APPLICATION_SUBMITTED: 'application_submitted',
  FORM_OPENED: 'form_opened',
  
  // Navigation events
  PAGE_VIEW: 'page_view',
  EXTERNAL_LINK_CLICK: 'external_link_click',
  
  // Engagement events
  SCROLL_DEPTH: 'scroll_depth',
  TIME_ON_PAGE: 'time_on_page',
  
  // Contact events
  CONTACT_FORM_SUBMITTED: 'contact_form_submitted',
  
  // Lab events
  LAB_DETAIL_VIEWED: 'lab_detail_viewed',
  
  // Join events
  TRACK_SELECTED: 'track_selected',
}

// Helper function to track form submissions
export const trackFormSubmission = (formType: 'core_track' | 'pipeline_track' | 'contact' | 'university' | 'investor') => {
  trackEvent(ANALYTICS_EVENTS.APPLICATION_SUBMITTED, {
    form_type: formType,
    timestamp: new Date().toISOString(),
  })
}

// Helper function to track page views
export const trackPageView = (pageName: string, additionalData?: Record<string, any>) => {
  trackEvent(ANALYTICS_EVENTS.PAGE_VIEW, {
    page_name: pageName,
    ...additionalData,
  })
}

// Type declarations for global analytics objects
declare global {
  interface Window {
    va?: (event: string, eventName: string, parameters?: Record<string, any>) => void
    gtag?: (...args: any[]) => void
  }
}
