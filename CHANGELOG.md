# Change log

What changed on the live site, newest first. "Site commit" is the commit in this repository that holds that version, for rollback. Details of the app source are kept privately.

## Live now, not yet a version

- Docs: change log updated (Dashboard Overview: six figures pick the chart)
- Docs: change log updated (Dashboard Overview: pick a measure)
- Tests: Dashboard chart checks follow the measure chart (amounts apart, Advisor row search, page text)
- Docs: change log updated (month chart labels and hover)
- Dashboard: Overview chart picks any Trends measure (buttons above the chart), amount on each bar and the dashed 3-month average; Executive Summary shows the picked measure by month
- Month chart hover: opens below the month on phones
- Month chart (Record and Dashboard): amounts never cover each other, hover as points
- Docs: change log updated (Dashboard chart amounts and budget line)
- Docs: change log updated (Record chart amounts, budget line, one view button, centred calendar)
- Dashboard: Overview chart uses the shared month chart (amounts on every bar and dot, budget set line, non-budget part), same as Record; Executive Summary chart and table follow (Budget set column)
- Record: amounts on the month chart, clear budget line, centred calendar
- Docs: change log updated (Dashboard report charts; Where your money went)
- Dashboard: 'Where your money went' replaces Biggest changes (top 8 spending categories, share, change vs the 3 months before), with its own report; Executive Summary follows the page order (Advisor, Where your money went, Trends)
- Docs: change log updated (Record page redesign B)
- Reports follow the Dashboard design: Executive Summary gets 'Income and expense by month' (Overview chart + table); Financial health chart = score ring + ratio cells; Trends chart = page-style rows with 12-month mini bars
- Record page redesign (design B): one year table
- Docs: change log updated (Dashboard redesign B)
- Tests: approved outputs for the Dashboard design B layout (same figures, new order; Advisor export button now before Trends)
- Dashboard design B: Overview totals strip + 12-month income/expense chart with net cash flow line; Financial health score ring, parts and ratio cells; Advisor one line per tip (click to open); Biggest changes as bars in its own card; Trends as a table
- Docs: change log updated (repeated notices keep their full 3 seconds)
- A quick notice raised again gets its full 3 seconds, not the rest of the first one's (moves test failed on it in Firefox)
- Docs: change log updated (shorter texts across the app; Advisor bullets; PDF section titles keep with content)
- PDF reports: a section title moves to the next page with its chart or table instead of standing alone at a page end
- Reports: Advisor Detail as bullets, one point per line (report window, print and PDF)
- Shorter texts on every page, setting, pop-up, note and report
- Docs: change log updated (Split export shares per expense; Transfer total)
- Docs: change log updated (restore automatic backups from a list)
- Planning: share per expense in the Split export, Transfer total, chips fitted before they show
- Tests: the backup list is read by itself, because Firefox leaves a list's entries out of a window's text
- Docs: change log updated (Delete data confirmation text)
- Delete data: confirmation text shortened (Gunkhaz)
- Docs: change log updated (Delete data asks first, no timer)
- Delete data: confirm inside the pop-up, delete only on its Delete button (no 5-second timer); test that nothing is deleted without the button
- Docs: change log updated (Settings status row merged; Planning Income/Remaining, payments in blue)
- Planning: chips are fitted again when the space changes without a window resize, such as when a scroll bar appears
- Settings: Status row merged into Google account; the Not saved badge says why a save was refused
- Planning: Income / Remaining instead of Allocated / Unallocated, and payments in blue
- Docs: change log updated (Change account switched on; Split share per expense)
- Settings: Change account switched on for the live site
- Planning: Split expenses shows each person's share as one chip per expense
- Docs: change log updated (Planning E3 chips on one line)
- Planning: Split expenses lists each item paid and each payment as a chip; every line of chips stays on one line with '+ more'
- Settings: the email link of an account change is pasted and confirmed in the app
- Docs: change log updated (Planning: Unallocated only with amounts, equal bank rows)
- Planning: Unallocated lists only incomes with an amount; all bank rows have the same height and fill the panel
- Docs: change log updated (Planning side panel design D5)
- Planning: Income & disbursement and Split expenses results get a side panel and one row per bank or person with chips
- Docs: change log updated (Income & disbursement heading removed)
- Planning: no 'Income banks' heading or description in Income & disbursement
- Docs: change log updated (Guide: Needed now says Mandatory)
- Guide: the "Needed" label on the set-up guides now says "Mandatory"
- Docs: change log updated (landing page text trimmed)
- Landing page: "Sample data" and "Opens only with the owner's Google account" removed
- Sale copy: accountChange can be switched on for a test copy
- Docs: change log updated (new Guide page, new landing and sign-out page)
- Tests: the landing page's twelve month labels stand side by side, in order, on rising steps in both browsers
- Tests: the landing page text is read without the drawing's month labels (Firefox joins them)
- Docs: change log updated (Settings: one Delete data card with pop-ups)
- Guide: new page with a list on the left, set-up guides for every service and a guide with a picture for every page
- Tests: planning-renames-currency step 7 opens Records through the Delete data pop-up
- Landing page: place for the Set-up guide link (shown once the Guide page work is merged)
- Landing and sign-out page: new design with the hills, the Dashboard on a PC and a phone, light and dark (L4)
- Settings > Data: Records and Settings lists merged into one Delete data section; each row opens its table with Delete all in a pop-up (Undo notice unchanged)
- Docs: change log updated (Backups card text; Settings guides for moving the database and backups, Google account row)
- Tests: the backups test signs out with the app's own Sign out, so the old session is no longer watched
- Settings: Change account stays off until it is tried on a spare real database; tests updated
- Docs: change log updated (footer text)
- Footer: remove "Personal use only" (and its dot); tests' expected footer updated
- Settings: change the Google account, guides for moving the database and backups; clean sale copy
- Backups card: rows are now Manual Backup and Automatic Backup, each showing only the last time (and Drive or Local for a manual one)
- Docs: change log updated (Split expenses: people added and renamed in the row)
- Tests: Split people rename through the inline People row (no pop-up); expected note 'Budi renamed to Bud.'
- Planning: Split people are added and renamed right in the row (Enter saves, Esc cancels, rename follows into expenses/payments); delete keeps its pop-up
- Docs: change log updated (last automatic backup shown in Settings)
- Backups: late warning at exactly 12px, like the line above it
- Backups: the late warning uses the same text size as the line above it
- Backups: the app shows the last automatic backup, in red when it is late; the GitHub backup job is frozen to one exact version
- Tests: the backup test gives the same result in Chrome and Firefox
- Docs: change log updated (automatic backups: Daily / Weekly / Monthly choice)
- Backups: Automatic row gets Daily / Weekly / Monthly beside Open on GitHub
- Auto backup: keep Google provider id 'finance-backups' (matches the setup Gunkhaz was given)
- Backups: automatic backup repo is gunkhaz/personal-finance-backup
- Docs: change log of every version (CHANGELOG.md), linked from the README
- Tests: same result in Firefox, tests named in the guide
- Automated tests: one set for the whole app, run on every push (Chrome and Firefox); income button label for several incomes
- Backups: scheduled to GitHub only, Back up now to device or Drive
- Planning: All (Main) Unallocated / Over by centred under the month box
- Planning: Split person delete pop-up as points (no 'This row will be deleted' line); All (Main) Unallocated / Over by right-aligned with the month box
- Planning: All (Main) % = categories ÷ month budget; Unallocated / Over by under the amount, hidden when all is allocated
- Planning: All (Main) shows Unallocated / Over by with its share of the month's budget
- Planning: month currency notice = Keep numbers / Convert with the 5-second timer; converts when the timer ends

## v2.200, 25 Dec 2026

Site commit: 499b4e3

- v2.100 test fixes: account rename updates Planning transfers, split person rename follows, remove person previews shares, month currency change asks Cancel/Keep/Convert, subscriptions without a category row get a line, no negative subscriptions, Delete all also clears incomes and split bills, Planning phone layout
- sub-category budget per category
- SOLD needs date and Exit, impossible values refused
- one Transfer line saves both rows
- used income name refused
- Planning Income Delete/Edit act on every ticked row

## v2.100, 25 Dec 2026

Site commit: f24e07b

- Fix batches from the v2.000 test (time zone setting, instalment Next Payment only, over-sell/over-pay confirms, join rows of one holding, renames keep formulas, phone header)
- typed account groups (type then account)
- dropdowns follow Settings lists, parent-child dropdowns in ledger rows
- balance sheet one line per instrument
- Asset Final Value total, black Depr. %
- Split expenses percent lines
- Planning B5 ruled tables, K3 colours, subscriptions vs budget (S3), subscriptions by account group
- table stripes with distinct hover/selected colours, Balance mismatch rows red
- year selector fix
- Cumulative cash flow (no estimate)
- TradingView button in Watchlist header

## v2.000, 24 Dec 2026

Site commit: c7c1f57

- Watchlist: screener, Market Sentiment, Instrument Comparison, Fundamental and Stock Scorecard removed, Open TradingView link bar added
- watchlists side by side (from 960 px), 10 rows per page, icon buttons by zone chips
- Current Holdings 10 per page, tiles follow filter chip
- Performance summary five tiles with Export and Expand (separate section removed), Capital loss legend
- Watchlist reports match page tables
- overdue backup warning

## v1.900, 23 Dec 2026

Site commit: 88409ec

- Watchlist: watchlists as flat price-bar tables (no cards), one tool bar above (Sort, Filter, Edit, Add), Added column, reward:risk colours, inactive rows last
- Current Holdings as one flat list (filter chips, maturity bar, Unrealized P/L / coupon / return, Long/Short forex, coupon to today without maturity)
- Performance summary per account (Total/Trading/Investing)
- lot calculator own Capital currency, pair rate, decimals
- header without Realized Return/Open Positions. Ledgers: Coupon Rate, Sell / Maturity Date, hidden Capital Gain + Total Coupon, Return = both, P/L totals include coupon (actual days / 365). Entry form: Fixed-Income maturity and coupon, rate examples. Settings: drag to rearrange, rename in place with cascade. Record: budget-month click lists that month. Balance: due next month split principal/interest. Backups: confirm before Restore

## v1.830, 16 Dec 2026

Site commit: bb59c95

- Watchlist new UI: Trading and Investing watchlists as cards (zone chips, price ladder, yield bar), Current Holdings as KPIs + allocation bar + list, Performance as monthly chart + compact table
- Cards/Table switch on each

## v1.820, 16 Dec 2026

Site commit: 2e9c0bb

- Lot Size Calculator top-left
- Planning: Split expenses "Who pays whom" renamed Payment

## v1.810, 16 Dec 2026

Site commit: e348c0b

- Tabs: Dashboard, Record, Statement, Planning, Balance
- Record: icon chart picker (Table, Bars, Heatmap), monthly stacked bars by category/sub category with legend, heatmap, header sort (desc/asc/reset), green/black/red chart values, Investment P/L moved to Watchlist
- Balance: Credit/Receivable lines show Principal and Interest
- Statement: one Detail toggle in header, Summary ratios (debt to assets, debt to net worth, savings rate, expense ratio, investing rate, net margin)
- Planning: minimize fixed

## v1.800, 15 Dec 2026

Site commit: 01820a1

- Dashboard: Monthly summary removed, Executive Summary ends at Advisor, date range and eye icon removed, simpler descriptions
- Credit and Receivable cards moved to Balance (renamed, bigger, click a line for its entries and totals)
- Record: Margin line in Monthly summary, Export and Expand on every section, chart type picker (Table/Bars/Donut/Stacked), all investment accounts, Investment P/L chart in report, calendar out of report
- Planning: Add a subscription at the bottom
- Watchlist (was Screener) with Instrument Comparison (2 to 8, same type), Fundamental (was Financial report)
- year box typing fixed
- info-only section descriptions on all pages

## v1.720, 12 Dec 2026

Site commit: 7142aab

- Dashboard: Money you owe and Money owed to you cards (with exports and in the Executive Summary), Monthly summary moved below Trends/Advisor and above the money cards, Budget and Investment performance cards removed
- Record: Budget set by category table (before Expense) and Investment P/L by account table (last)

## v1.710, 12 Dec 2026

Site commit: 7da16a5

- Planning: one Show in currency (top right) for income, subscriptions and split, Refresh rates as an icon beside the rate, Split Payment text, number boxes keep the cursor while typing
- Balance: Accept clears itself when the balance or reference changes, click Logged Balance to set the reference (with confirm)
- Statement: Summary card (balance sheet, income, cash flow) with export
- Dashboard: Net worth and Cash and bank trends, Advisor Strip A + verdict layout, Asset mix and Income sources cards, Credit as Total credit % of income
- Screener: Stock scorecard merged in, Current Holdings table
- Entry form: account pickers follow Settings > Accounts (accounts with a Balance entry)

## v1.700, 10 Dec 2026

Site commit: 3ef2c14

- Milestone 1. Budget page renamed Planning (labels only, data unchanged)
- Planning split: carry-over copies every expense line at 0 plus unpaid amounts
- Dashboard Income/Expense card: money-back expenses lower their category, left out of Top lists, value colour follows its sign

## v1.610, 10 Dec 2026

Site commit: ea0fe16

- Entry form: negative Transaction amounts allowed (lower that category's spending, budget Used and statements)

## v1.600, 9 Dec 2026

Site commit: 89bd2fe

- New Statement page (balance sheet at period end with prepaid expenses, income statement, cash flow statement; tables-only reports)
- Dashboard: Accounts card, Balances option and Net worth removed (Executive Summary shows the Balance sheet)
- Record: transaction calendar month cards
- Ledgers: hidden Group column, full names in filter chip, special filter includes its sort
- Budget: list layout with per-row buttons, modifiers under their bank, Free never below 0, Shared/Transfer fixes and bar colours, Split expenses rebuilt per bill (people, expenses, payment, completed, carry-over that also completes the original, export 'Split Expense Bill')
- top tabs on one row
- pop-ups size to content
- pending delete auto-confirms

## v1.520, 5 Dec 2026

- Ledger: header totals in main currency with code, live market refresh on Trading/Investing, column widths fit widest value across sort/filter, no preset special filters, Asset revision (Asset value, In Possession Yes/No, depreciation % and sale %, Group never shown)
- Budget: duplicate Income in filter/sort fixed
- Entry Form: standalone Asset removed, assets recorded through Expense/Income with separate Asset value (purchase, gift, sold, donated)

## v1.510, 4 Dec 2026

- New logo A (G with rising arrow) and site icons
- phone bottom bar fixed 60px (Firefox), pop-ups use visible phone height (Save as PDF / Close on one row)
- Budget: several incomes show all banks and modifiers with an Income column, Total per bank in export, Allocated/Unallocated totals with per-income breakdown, original chip highlight, drag to reorder income cards

## v1.500, 4 Dec 2026

- phone bottom bar fixed to one row at the screen bottom
- phone Ledger card notes follow PC rows

## v1.431, 4 Dec 2026

- shared Received/Own share
- income delete cascade
- editable allocation amount
- export keeps scroll

## v1.430, 3 Dec 2026

- Budget rounds 3-5: Dashboard-style selectors, currency on All (Main), one Income & disbursement section with banks per income, percent amounts capped at 100% (2,5% fix), modifiers limited to declared banks, single export
- Confirm button on Undo/Cancel notifications
- negative number input fix

## v1.420, 3 Dec 2026

- Budget planner (Main > categories > sub-categories), regular income + linked disbursement, Ledger: red rows reverted, one calendar icon, Add starts empty, entry-form defaults, HOLD not bold, multi-select filters, greyed-out buttons until valid, dropdown filter values, account currency on add/edit
- Today button in calendars
- Dashboard/Ledger monthly summary match

## v1.410, 2 Dec 2026


## v1.400, 1 Dec 2026

- Entry form: Description and Notes side by side, hints show only the default, jump to the first missing field
- Ledgers: move Show 50/100 entries selector to the top right beside Entries
- Excel-style number typing on Balance, notes and every shared number cell
- Ledgers: 50 or 100 entries per page, pager always shown, same header height on every ledger
- Entry form: greyed-until-Function availability back with Excel positions; budget picker two rows; drop budget hint
- Grey out Stock scorecard as not reworked yet
- Entry form: Excel Basic/Details/Finance order, fields open before Function, Excel-style number typing
- Guide: drop the removed Backend page
- Guide page: current page names, short points, all pages listed
- Ledgers: Excel-style number typing in Add/Edit, comma can be typed, header floats under the tool bar
- Accounts follow the Excel order: account type, then their row in Settings > Accounts
- Grey out Budget, Screener, Financial report and Comparison as not reworked yet (still openable)

## v1.311, 1 Dec 2026

- Web build: app icon, home-screen icon and manifest links
- Online database import: say exactly why a file did not open
- Online database: fix header comment on import file types
- Docs: web build import and backup format
- Online database: import .pfbackup too, same backup format as the Backups add-on
- Web build: leave out the mockup's default account name
- Remove the Backend page (Gunkhaz): file, styles, Pages menu entry, header text and doc mentions
- Entry form: Record as asset box in Classification; Asset section only when ticked
- Entry form: record an expense as an asset in one go
- Investment buys setting: count buys as Transfer (Excel) or Expense in every calculation
- Reports: turn wide month tables on their side for portrait; standalone Monthly Summary report prints landscape
- Ledgers: applying a custom filter turns the special filter off
- Settings side tabs one row high
- Settings > Data: Offline database back on top, with a CSS guard so offline-db.js changes can't move it

## v1.310, 1 Dec 2026

- Ledgers round 4: balanced column widths, header stays on top while scrolling, special filter clears other filters
- Ledgers round 3: fx columns in place, own-currency trading values, summaries follow the view, header and pop-up fixes
- Price sheet clean-up: app sends k=px / k=fx full lists; sheet deletes symbols no longer held or currencies removed
- Ledgers: select-all box, Current Principal, column changes, wrapped headers, no rates in ledger reports
- Price sheet script: currency pairs use GOOGLEFINANCE without attributes, currency from the pair, empty trade time; old rows repaired by themselves; update guide
- Database pages: Edit, Add and Delete pop-ups fill the screen width
- Settings round 2: Currency & Exchanges with bullet-point how-to; categories and account types open their linked list under the row on phone, toggle to close, nothing selected at first
- Design v1.31: app font in report charts, reports fit the window (text wraps, wide tables smaller), + − × drawn exactly centred, × rule limited to the entry form close button
- Entry form: top buttons show only their own icon (× mask only on close), minimise line centred

## v1.30, 30 Nov 2026

- Guide: list the new design files
- PDF: keep words whole in table cells
- PDF: header words never split across lines
- Icon bar: fit all tool buttons on one phone row
- Design v1.30: report view choice beside close, app font in app and PDF, portrait-only PDF, short file names with view code, charts on every report, centred + - x icons, equal header height, shared icon tool bar, phone footer alignment
- Database pages v1.30: icon tool bar, special filter, summary, select column, frozen date, info above table, export
- Dashboard: help text points to Settings > Investing & payments
- Settings v1.30: Live price integration in General, ISO currency picker in Cross rates, linked Categories and Accounts lists, account types, Investing & payments, offline database on top of Data
- Dashboard v1.30: overall score, compact health, Trends and Advisor above Monthly summary
- Entry form: asset rows by hand, dependency written inside greyed fields, everything but Function greyed until a function is picked
- Reports: show charts in the report window and Save as PDF
- Offline database: off by default, switch in Settings > Data
- Database tool bar: Reset view before Formula, rename Formula columns to Formula, remove Select all
- Exchange rates: full cross-rate matrix (every currency pair) from the Google Sheet
- Phone layout: bottom bar for Pages/New entry, Settings tab grid, full-width form fields, stacked Add rows editor
- Currencies: right-align rate header; guide covers exchange rates
- Exchange rates from the Google Sheet, Frankfurter as fallback, then last saved rates
- Market prices: Google Sheets (GOOGLEFINANCE) + CoinGecko, Live/Manual in Settings
- Asset page: database tools, account group, paying account, sale, value and depreciation columns; entry form, dashboard, Executive Summary and Backend follow
- Add Backend page: read-only workings behind Trends, Advisor and every other page
- Dashboard: label every Trends tile and Advisor tip with its aspect
- Dashboard: add Trends and Advisor cards with expand, export and report sections
- Entry form: receivable transfers get Credit type and rate again
- Database pages: button tool bar, multi-sort, filter, search, multi-row select, bulk add/edit/delete, Jan 2027 budget period, hidden rows toggle

## v1.21, 29 Nov 2026

- Entry form: typing Next Payment updates status, remaining and the linked transfer logs
- Entry form: transfers shown in black (neither income nor expense)
- Entry form: in the Payment preview only Next Payment is editable; the rest is worked out
- Entry form: hand-added obligation, payment and investment rows start with no method; it must be picked
- Entry form: a row added with + scrolls into view and gets the cursor
- Entry form: section 2 renamed Classification
- Entry form: fields line up on a shared grid (label, control, helper rows)
- Entry form: prerequisite shown as the field name, right-aligned and smaller
- Entry form: forex rate tip as a currency pair, click to use it
- Entry form: transfer credit fields only for a credit source, prerequisite hint inline with the field name
- Entry form: prerequisite hint sits under the field name
- Entry form round 8: every field shows, greyed until its prerequisite is picked (except transaction credit and investment forex fields)
- Entry form round 7: nominal payment tips, Undo only keeps the form open, greyed fields before function type, investment tips
- Guide: design A removed
- Notifications: smaller font (12.5px) and slimmer button
- Entry form round 6: Excel minimum/full payment, linked logs for hand-added rows, save then close on timer, wording
- Notifications: one row, quick notices 3 s, Undo confirmations 5 s
- Guide: name the master thread
- Guide: the master thread assembles and publishes
- Split the app into per-page files (v1.10)
- Add Personal Finance web app source (mockup v1.03 + login page)

