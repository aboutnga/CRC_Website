# CRC news and daily living

The existing six-hour Cloudflare rebuild refreshes both `/ko/news` and `/ko/daily` once these changes reach main. Korean pages use Korea Times US, Korea Daily, Radio Korea and Koreatown Press. `/daily` uses English-language sources only.

Koreatown Press is collected from its public home, local, USA and town listings. `datePublished` (including its timezone) is used; updated dates are not substituted. Korea/world/opinion/press-release article paths are rejected. Other sources retain their published RSS/direct dates. Missing or tied publication dates cannot establish a definitive first publisher; a stable URL tie-breaker prevents the result changing with network timing.

`newsDuplicates.ts` selects the earliest known publication across each duplicate group. It normalizes punctuation and spacing, matches highly similar headlines, and has narrowly scoped event rules for recurring stories with substantially different titles. It does not use image presence or outlet preference. Completely rewritten headlines can still require an additional editorial rule. Do not broaden a rule to a whole topic: distinct incidents and later material developments must remain visible.

Daily filters in `dailyNews.ts` favor local economy, public benefits, health, safety and useful community information. Organization announcements, campaign promotion and explicitly labeled opinion are excluded. Filters are heuristics, not a guarantee of political neutrality. Useful public-policy reporting remains eligible.

The bulletin retains a validated seven-day snapshot if sources fail, with original dates. Forty recent Korean links are displayed. The fraud page retains its existing history behavior and source/category filters.

## Image preview status

`dailyImages.ts` contains the dated October 14 preview snippets approved during layout work: Bing weather, the user's USD/KRW crop, and the user's combined California Lottery crop. These are **not automatically refreshed**. Their capture date is shown next to the image group. Do not label these values live or publish this as a fully automated utility panel until source capture has been implemented and verified. News links refresh independently.

## Checks

Run the existing `scripts/test-news-*.ts`, `scripts/test-radio-korea.ts` and new `scripts/test-daily-news.ts` with tsx, then `npm run build`. Review `/ko/daily`, `/daily`, `/ko/news` at desktop and mobile widths. The optional local `probe-daily.ts` is diagnostic only and is not needed for deployment.

## Daily news headline location rule

The main lists on /daily and /ko/daily exclude headlines explicitly naming an out-of-state location (for example New Jersey, New York, Chicago or Texas). They do not require a California mention. General informative stories remain eligible under the original editorial rules; an out-of-state location in the summary alone does not remove a story. A headline naming both California and another state is excluded conservatively. This is a headline-based heuristic: a story outside California can remain if its headline omits its location.

The same predicate applies to fresh, saved, held, fallback and live-feed candidates and ordinary builds of the published snapshot. The separate sports/entertainment block, fortune, stock report, utility images, fraud-news page, and update schedule retain their existing rules. Validate with scripts/test-daily-locality.ts and the existing regression suite.

## Rental content

Other rental and lease items and rental-housing news (including rent, tenancy and eviction articles) are withheld from regular daily editions. Only on Sunday in America/Los_Angeles may rental items fill an otherwise empty eligible main news list; any eligible non-rental story in either language suppresses that fallback. Ordinary builds re-filter saved editions, and publication applies the same rule, so saved items and late-discovery backfill cannot bypass it. Existing date, locality and editorial exclusions still apply. The decision uses the displayed edition's timestamp to preserve the overnight freeze. No other schedules or page layouts change.

The rental review preview is regenerated from the retained candidate pool using prepareDailyPublication, preserving timestamps and publication history; do not pad the list with previously published stories or classifieds. Society/economy discovery was audited against the two publishers' section pages. Standard collection already visits those pages. Rental removal is applied before the 40-story language limit on future publication, so eligible non-rental stories fill available slots.

Direct recruiting ads (including employee募集/직원 모집, job-opening solicitations, and recruiter consultation ads) are excluded from daily news in both languages and retained snapshots. Employment, wage, and public job-support reporting retain their existing eligibility.


## Matrix update — November 1, 2026

Apartment advertisements are eligible only for Saturday and Sunday editions in Los Angeles, including manually selected or saved listings. Weekend ads can fill remaining spaces after news. Monday through Friday editions omit them. Real news always takes priority over advertisements. Apartment/housing ads and explicitly labeled advertisements that pass existing eligibility rules go at the bottom of the same list, after every news article. Within each group keep newest first. News also takes priority when selecting the 40 available slots; a newer or manually requested ad must not displace eligible news. No extra section heading is added. Existing exclusion and rental-eligibility rules still apply; this does not authorize previously excluded business promotions.

오늘의 운세 retains the latest eligible published entry with its actual date until a newer entry is available. Never relabel an older entry as today just because the daily bulletin refreshed.

## Daily Korean American consumer reporting

오늘의 생활정보 includes new fraud and consumer-harm reports from 미주한국일보, 미주중앙일보, 라디오코리아 and 코리아타운프레스 alongside other daily news. Collect the same targeted publisher feeds used by 사기·소비자 피해 뉴스 and check its published collection on each scheduled refresh. Apply the existing Pacific publication window, overnight hold, editorial rules and duplicate checks. Reserve slots for eligible new consumer reports before filling the usual 40-story list, then show news newest first with apartment advertisements last. The dedicated fraud page keeps its longer-running collection and existing refresh schedule.

## Education bylines

Education, admissions, academy, scholarship and student-program articles in 생활정보 require a verified journalist byline or publisher journalist profile. Exclude academy-director (원장), business-owner (대표), consultant and ASK미국 education columns. Hold education stories with an unverified byline, including when a publisher lookup fails. A journalist may quote an educator in independent reporting. Apply the same rule when rebuilding saved editions.


## November 20 matrix clarification
- Informative national-security and diplomatic reporting is eligible, including 미중러 정상 자리배치. Campaigns, endorsements, partisan promotion and voting coverage remain excluded.
- Prioritize LA/OC/Southern California and practical national information. Exclude nonlocal organization campaigns such as 미주총연 재외동포 DB 등록.
- Daily includes newly published eligible Korean American scam/consumer-harm reports. The separate scam page retains them as a collection; they are not exclusive categories.
- Unseen recent scam reports use the same first-morning 48-hour window as other reporting. Previously displayed reports are not relabeled or recycled into today's Daily list.
- Deduplicate same events across publishers, keep earliest eligible report, then sort newest first. Main edition remains capped at 45.

## November 25 audit
Treat breaking/comprehensive bulletin labels as the same story, and group the same tariff, monthly PCE, king-tide and market-cap events before the 45-headline limit. Keep the earliest eligible report and newest-first display order. Exclude organization outreach recaps, church/youth events, alumni gatherings and foundation award publicity. Preserve genuine scam reporting, ordinary benefits information and the approved national-security exception.

## December 2 audit
Exclude alumni invitations, organization office moves/board expansion, donation publicity and literary-journal announcements. Deduplicate the same Micron shortage report, NATO spillover warning, pipe-bomb arrest, chip-leak hearing, and Kim Doyoung award. Preserve distinct traffic closure/reopening developments. Consumer class-action compensation belongs in Daily and the consumer-news collection. Keep the original publication dates.
