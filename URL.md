# URL Handling Improvement Checklist

To streamline future URL-related enhancements, implement the following steps:

- [x] Centralize URL sanitization in the server’s transformer or seed parser (e.g. in `transformJobFromDB` or `parseJobsSource`).
- [x] Create a client-side `normalizeContactInfo(job: Job)` helper/view-model that derives `hasWebsite` and moves invalid URLs into `comments`.
- [x] Extract a reusable `<ContactInfo>` React component that handles email/website rendering and default text (`No web site provided`).
- [x] Add unit tests covering URL edge cases: valid URLs, missing URLs, and explanatory text goes into comments.
