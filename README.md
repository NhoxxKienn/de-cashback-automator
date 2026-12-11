# Cashback reset reminder

Set a countdown for a confirmed German cashback reset time and download an optional calendar reminder. Open the official campaign page from the reminder and submit your claim there. Wagner and Pepsi are manual examples; their published terms exclude automated participation.

The app runs entirely in your browser. It has no account, analytics, backend, or fields for personal details and receipts. Calendar files contain the campaign name, link, and reset time. Importing a file into a synced calendar may share those event details with your calendar provider.

## Hosting

In the repository's **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/docs`. Only `docs/` is intended for publication. For local use, serve `docs/` with a static HTTP server on localhost.

Enter the next verified reset in Berlin local time; a daily or weekly quota does not establish an exact reset time. The countdown updates while the browser tab is open and awake. To get an alert with the tab closed, import the downloaded `.ics` file into a calendar that supports event reminders.
