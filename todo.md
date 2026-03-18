# Crypto Opportunities Dashboard - TODO

## Database & Backend
- [x] Create opportunities table with all required fields (name, type, status, risk level, rewards, source, etc.)
- [x] Create timestamps table for tracking opportunity updates
- [x] Implement database query helpers for filtering and searching
- [x] Build tRPC procedures for fetching opportunities with filters
- [ ] Add pagination support for opportunities list

## Frontend - Dashboard Layout
- [x] Create responsive dashboard layout with header and navigation
- [x] Implement sidebar navigation for opportunity categories
- [x] Add search bar with real-time filtering
- [x] Create filter panel for risk level, status, and type
- [ ] Add sorting options (by reward, risk level, date)

## Frontend - Opportunity Display
- [x] Build opportunities table component with all columns
- [x] Create opportunity detail card/modal view
- [x] Implement risk level color-coded badges (Low/Medium/High)
- [x] Add status indicators (Active/Potential/Past)
- [x] Display reward information with formatting
- [x] Show source links and reference documentation
- [x] Add timestamp display for last updated

## Frontend - Features
- [x] Implement search functionality across opportunity names and descriptions
- [x] Build category filtering (Airdrops/Testnets/Bounties)
- [x] Add risk level filtering
- [x] Implement status filtering
- [ ] Add sorting by reward amount, risk level, date
- [x] Create loading states and skeletons
- [x] Implement empty state messaging
- [x] Add error handling and error states

## Data & Content
- [x] Populate database with researched airdrops (8 opportunities)
- [x] Populate database with researched testnets (7 opportunities)
- [x] Populate database with researched bounties (4 opportunities)
- [x] Add source URLs and reference links
- [x] Add participation instructions for each opportunity
- [x] Verify all data for accuracy and legitimacy

## Styling & UX
- [x] Implement modern, clean design aesthetic
- [x] Add color-coded risk indicators (Green/Yellow/Red)
- [x] Create responsive design for mobile/tablet/desktop
- [x] Add hover effects and interactions
- [x] Implement proper spacing and typography
- [x] Add icons for opportunity types
- [x] Create consistent component styling

## Testing & Deployment
- [x] Write vitest tests for backend procedures
- [x] Test filtering and search functionality
- [ ] Test responsive design on multiple devices
- [ ] Verify all external links work correctly
- [ ] Create checkpoint before deployment
- [ ] Deploy to production
