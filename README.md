# Victorian election dashboard

A static election-count replay for educational purposes. The dashboard is not a source of truth. Counts and leads are provisional observations from recovered snapshots.

![Election dashboard replay showing district leads and vote counts](dashboard-preview.gif)

The replay uses sparse snapshots. Observation times do not establish when individual ballots were counted. Some reported counts exclude informal ballots. Latest saved observations have not been reconciled against the current VEC total for every district. Previous party holdings are used until an observation is available.

## Hosting

Deploy this directory with Cloudflare Pages and its Pages Functions. Set the MAPBOX_PUBLIC_TOKEN environment variable to a Mapbox public token in the Pages project before deployment. The function at /api/mapbox-token returns the token to the browser, so it is publicly visible. Mapbox GL JS requires internet access. Check token usage and available URL restrictions. If the token or Mapbox cannot load, the fallback map is shown.

## Sources

- Victorian Electoral Commission district results: https://www.vec.vic.gov.au/results/2026-results/district-election-page
- ABC electorate guide: https://www.abc.net.au/news/elections/vic/2026/guide/electorates
- Victorian district boundaries, Vicmap Admin (CC BY 4.0): https://discover.data.vic.gov.au/dataset/vicmap-admin-state-assembly-polygon-2022

Individual observations retain source links in the dashboard data where available. Supporting evidence remains in the project folder.
