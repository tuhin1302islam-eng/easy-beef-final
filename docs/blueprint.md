# **App Name**: Easy Beef

## Core Features:

- Homepage Summary Cards: Display total payments, expenses, and remaining balance. Link to the Expenses page.
- Admin Section Authentication: Password protection for the entire /admin section using the specified password. Toast notifications for incorrect login.
- Dashboard Summary Cards: Show key metrics: total payments, members, transactions, and expenses.
- Public Read-Only Payments Summary: Displays a summary table of latest payment for each member. Clicking rows navigates to member's public profile.
- Admin Members Table: Display table of all members with options to View, Edit, and Delete members.
- Admin Expenses Table: Table for expenses.  Allows for expense additions and removals.
- Data Management: Utilize server actions to manage all data operations. Ensure all pages use dynamic rendering to guarantee the displayed data remains up-to-date with real-time information.

## Style Guidelines:

- Primary color: Deep violet (#673ab7) to convey both sophistication and approachability. The violet subtly hints at blending the responsibilities within the shared space.
- Background color: Light grey (#f0f2f5), almost the same hue as violet but heavily desaturated and bright to make other colors stand out.
- Accent color: Indigo (#3f51b5), a different hue (about 30 degrees 'left' on the color wheel), more saturated than primary to create focus for elements of interest.
- Body and headline font: 'Inter' sans-serif font, which balances a modern, machined, objective, neutral look; suitable for headlines or body text
- Lucide-react icons for consistent UI elements across the app.
- Responsive design using Tailwind CSS, with collapsed sidebar navigation on desktop and slide-out on mobile.
- Subtle transitions and animations for UI elements, improving UX.