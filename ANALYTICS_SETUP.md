# Analytics Setup for sharifventures

This project includes two analytics solutions:

## 1. Vercel Analytics (Automatic)
- ✅ **Already enabled** - Works automatically when deployed to Vercel
- **Privacy-focused** - No cookies, GDPR compliant
- **Real-time** - See visitors in real-time on Vercel dashboard
- **Free tier** - Up to 2,500 page views/month

### View Analytics:
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click "Analytics" tab

## 2. Google Analytics 4 (Optional)
- **More detailed** - Advanced tracking and insights
- **Requires setup** - Need to add measurement ID

### Setup Google Analytics:
1. Go to [Google Analytics](https://analytics.google.com)
2. Create a new GA4 property for sharifventures.co
3. Get your Measurement ID (format: `G-XXXXXXXXXX`)
4. Add to your environment variables:

```bash
# Create .env.local file
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

5. Redeploy your site

## 3. Custom Event Tracking

The site automatically tracks:
- **Form submissions** (Core Track, Pipeline Track, Contact)
- **Page views**
- **External link clicks**

### Available Events:
```typescript
- application_started
- application_submitted  
- form_opened
- page_view
- external_link_click
- contact_form_submitted
- lab_detail_viewed
- track_selected
```

## 4. Privacy & GDPR Compliance

- **Vercel Analytics**: No cookies, automatically compliant
- **Google Analytics**: May require cookie consent banner for EU users
- Both solutions respect user privacy and follow best practices

## 5. Viewing Your Data

### Vercel Analytics:
- Real-time visitor count
- Page views by page
- Referrer sources
- Geographic data

### Google Analytics (if enabled):
- Detailed user journeys
- Conversion tracking
- Custom event analysis
- Advanced segmentation

## 6. Next Steps

1. **Deploy your site** - Vercel Analytics will start working immediately
2. **Optional**: Set up Google Analytics for more detailed insights
3. **Monitor**: Check your analytics regularly to understand user behavior
4. **Optimize**: Use data to improve your site and application process

## 7. Troubleshooting

- **Vercel Analytics not showing**: Make sure you're deployed to Vercel
- **Google Analytics not working**: Check your measurement ID in environment variables
- **Events not tracking**: Check browser console for errors

---

Your analytics are now set up and ready to track visitor behavior on sharifventures! 📊
