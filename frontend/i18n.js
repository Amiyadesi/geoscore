(function (global) {
  'use strict';

  const UI_LANGUAGE_KEY = 'geoscore:ui-language';
  const REPORT_LANGUAGE_KEY = 'geoscore:report-language';
  const SHARED_LANGUAGE_KEY = 'sayori:ui-language';

  const EN = {
    'app.documentTitle': 'GeoScore — Evidence-first SEO & GEO Audit',
    'tools.documentTitle': 'GeoScore — Free SEO Tools',
    'language.label': 'Language',
    'language.english': 'English',
    'language.chinese': '中文',
    'nav.skip': 'Skip to main content',
    'nav.free': 'Free audit',
    'nav.pricing': 'Site Pass',
    'nav.tools': 'Free Tools',
    'nav.docs': 'Docs',
    'nav.how': 'How it works',
    'nav.fresh': 'Start Fresh',
    'hero.eyebrow': 'Evidence-first SEO + GEO audit',
    'hero.title': 'Check verifiable SEO and GEO issues',
    'hero.description': 'GeoScore reviews public-page evidence and suggests fixes. Search engines, regions and queries use different systems, so no score predicts or guarantees ranking.',
    'hero.limit': 'No signup · 2 fresh audits/hour · monitoring & downloads need Site Pass',
    'hero.feature.seo.title': 'Factual SEO',
    'hero.feature.seo.body': 'Indexability, metadata, structure, schema and performance',
    'hero.feature.geo.title': 'GEO readiness',
    'hero.feature.geo.body': 'Entity clarity, extractability, authorship and source support',
    'hero.feature.evidence.title': 'Evidence first',
    'hero.feature.evidence.body': 'Every action names the page, observation, fix and re-check',
    'hero.trust.noTracking': 'No advertising profiles',
    'hero.trust.noAccount': 'No account needed',
    'hero.trust.open': 'MIT open source',
    'hero.input.label': 'Website domain or public URL to audit',
    'hero.input.placeholder': 'blog.example.com or https://example.com/post',
    'hero.audit': 'Audit',
    'hero.try': 'Try:',
    'hero.example': 'See a live example audit →',
    'product.eyebrow': 'GeoScore for practical decisions',
    'product.badge': 'Evidence first',
    'product.title': 'See what to fix, why it matters, and what to verify',
    'product.body': 'GeoScore turns public-page evidence into a prioritized SEO + GEO repair plan. It separates observed checks from predicted simulations, so you can act without ranking promises.',
    'product.benefit.evidence': 'Evidence-linked findings with page, observation, fix and re-check',
    'product.benefit.geo': 'Factual GEO readiness for entities, authorship, extractability and sources',
    'product.benefit.performance': 'PageSpeed and CrUX evidence shown with provider status',
    'product.recommend.title': 'When GeoScore is a good fit',
    'product.recommend.body': 'Use it for a fast baseline before a redesign, content sprint or AI-search readiness project—especially when you need a repair queue instead of a vague marketing score.',
    'product.pricing.title': 'Simple pricing',
    'product.pricing.note': 'One domain per pass',
    'product.pricing.free.title': 'Free audit',
    'product.pricing.free.price': 'HK$0',
    'product.pricing.free.body': 'Up to 2 fresh public-site audits per hour. Monitoring and full report downloads need Site Pass.',
    'product.pricing.pass.title': 'Site Pass',
    'product.pricing.pass.price': 'HK$49 one time',
    'product.pricing.pass.body': 'Unlock monitoring, full Markdown repair-pack download, shareable report and 3 re-audits for one domain.',
    'product.pricing.pass.cta': 'Buy Site Pass',
    'product.pricing.checkout': 'After an audit, the report generates a checkout link bound to that domain.',
    'customApi.summary': 'Optional custom API',
    'customApi.body': 'Optional. Use a compatible API once after the factual audit to build query and answer evidence. It never changes the factual score.',
    'customApi.key.label': 'API key',
    'customApi.key.placeholder': 'Used once; never saved',
    'customApi.base.label': 'HTTPS Base URL',
    'customApi.base.placeholder': 'https://api.example.com/v1',
    'customApi.model.label': 'Model',
    'customApi.model.placeholder': 'Type a model or fetch the list',
    'customApi.fetchModels': 'Fetch models',
    'customApi.fetchingModels': 'Fetching models…',
    'customApi.modelsLoaded': '{count} models loaded. Choose one or type a model manually.',
    'customApi.privacy': 'The three fields are cleared before the audit starts and are never written to browser storage, the URL, or reports.',
    'customApi.queued': 'Custom API is ready for one post-audit evidence request. The factual audit remains unchanged.',
    'customApi.sent': 'The one-use custom API request was sent and the browser copy was cleared.',
    'customApi.complete': 'Custom API evidence was added separately from the factual scores.',
    'customApi.error.required': 'Enter the API key, HTTPS Base URL, and model, or clear all three fields.',
    'customApi.error.https': 'Enter a clean HTTPS Base URL without credentials, query parameters, or a fragment.',
    'customApi.error.fetch': 'Models could not be loaded. Check the key and Base URL, then try again.',
    'customApi.error.emptyModels': 'The API returned no usable model IDs. You can still type a model manually.',
    'customApi.error.evidence': 'The one-use custom API evidence request failed. The factual audit and scores are unchanged.',
    'customApi.error.audit': 'The audit did not complete, so the one-use custom API configuration was discarded.',
    'semantic.loading': 'AI loading…',
    'semantic.ready': 'AI search',
    'meta.title': 'GeoScore at a glance',
    'meta.subtitle': 'Live product facts come from the deployed API.',
    'meta.version': 'Version',
    'meta.pages': 'Site sample',
    'meta.pages.value': 'Up to {count} HTML pages',
    'meta.modes': 'Audit modes',
    'meta.checks': 'Check registry',
    'meta.checks.value': '{scoring} scored · {informational} info · {predicted} Predicted',
    'meta.optional': 'Optional modules',
    'meta.optional.value': '{count} reported as not run',
    'meta.rate': 'Fresh-audit limit',
    'meta.rate.value': '{count} per IP / {hours}h',
    'meta.license': 'License',
    'meta.source': 'Source',
    'meta.loading': 'Loading live product facts…',
    'meta.unavailable': 'Live facts are temporarily unavailable. The audit remains available.',
    'scope.title': 'Audit scope and limits',
    'scope.pages': 'Site mode samples up to five public HTML pages. URL mode checks one target and may read the homepage for context.',
    'scope.evidence': 'Only observed, applicable checks enter the factual score. Missing provider data is shown as unknown or error.',
    'scope.ranking': 'Recommendations can improve clarity, crawlability and usability, but search algorithms differ and rankings are never guaranteed.',
    'scope.docs': 'Read the full documentation →',
    'scope.subtitle': 'GeoScore audits public HTTP(S) sites. Private networks, IP literals, credentials and custom ports are rejected.',
    'scope.fetch.title': 'Bounded public fetches',
    'scope.fetch.body': 'Site mode samples the homepage, About page and representative internal pages. URL mode audits the target and may read the homepage for context.',
    'scope.sources.title': 'Optional evidence sources',
    'scope.sources.body': 'PageSpeed, CrUX, W3C Nu, Common Crawl, DNS, certificate logs and other public APIs can add evidence. Provider failure is reported as unknown or error, not as a penalty.',
    'scope.advice.title': 'Informational, not professional advice',
    'scope.advice.body': 'Results are SEO/GEO signals, not legal, financial, compliance, penetration-testing or professional security conclusions.',
    'checks.title': 'What GeoScore checks',
    'checks.subtitle': 'Known, applicable factual checks determine readiness scores. Unknown, error and not-applicable states do not reduce them.',
    'checks.index.title': 'Indexability and discovery',
    'checks.index.body': 'robots.txt, sitemap discovery, canonical URLs, noindex directives and public fetch status.',
    'checks.page.title': 'Page semantics',
    'checks.page.body': 'Titles, descriptions, headings, language, links, images and cross-page consistency.',
    'checks.schema.title': 'Schema fit',
    'checks.schema.body': 'JSON-LD presence is separated from whether a schema type fits the detected site and page type.',
    'checks.geo.title': 'Factual GEO readiness',
    'checks.geo.body': 'Entity and author consistency, direct answers, extractability, claim/source support, statistic provenance and freshness.',
    'checks.performance.title': 'Performance evidence',
    'checks.performance.body': 'PageSpeed lab data and CrUX field data retain source, status and partial-failure details.',
    'checks.predicted.title': 'Predicted visibility',
    'checks.predicted.body': 'AI simulations are clearly labelled Predicted, carry zero scoring weight and are not presented as real citations.',
    'why.title': 'SEO and GEO work together',
    'why.body': 'Search and answer systems both need crawlable pages, clear entities, extractable answers and well-supported claims. GeoScore turns those observable signals into a prioritized repair list without inventing business facts.',
    'report.includes.title': 'What the report includes',
    'report.includes.profile': 'Site profile and confidence before scores',
    'report.includes.pages': 'The sampled pages and evidence source for each finding',
    'report.includes.actions': 'Three priority actions on screen, plus every failed check in one Markdown repair report',
    'report.includes.fixpack': 'Per-item AI fix packs remain optional advanced details for recorded failures',
    'faq.title': 'Frequently asked questions',
    'faq.subtitle': 'Short answers about scoring, predictions, privacy and limits.',
    'faq.free.q': 'Is GeoScore free?',
    'faq.free.a': 'Yes. Free use allows up to 2 fresh audits per hour. Cached report views do not consume that quota. Continuous monitoring and full repair-report downloads require Site Pass.',
    'faq.predicted.q': 'Does GeoScore monitor real AI citations?',
    'faq.predicted.a': 'No. It audits factual SEO/GEO readiness and may show a separate Predicted simulation. It does not claim to observe live citations from third-party answer engines.',
    'faq.score.q': 'How are scores calculated?',
    'faq.score.a': 'Known, applicable pass/fail checks form the raw weighted score. Critical, major and minor failures cap a category at 49, 79 and 94; incomplete coverage or confidence can lower it further. Evidence below the minimum returns no overall score.',
    'faq.language.q': 'Which language does the report use?',
    'faq.language.a': 'The product follows your saved UI language. The report defaults to the audited page language and has its own saved English/Chinese switch.',
    'faq.data.q': 'What data is stored?',
    'faq.data.a': 'GeoScore stores public audit results and operational rate-limit/cache data. Do not submit confidential or private URLs.',
    'faq.local.q': 'Can it audit localhost or private networks?',
    'faq.local.a': 'No. Only public domain hostnames and public HTTP(S) URLs are accepted.',
    'footer.tagline': 'Evidence-first SEO and GEO audits for public websites.',
    'footer.fairUse': 'Free audit · Site Pass',
    'footer.noAccount': 'No account needed',
    'footer.noTracking': 'No advertising profiles',
    'footer.opensource': 'Open source',
    'footer.example': 'Example audit',
    'footer.github': 'GitHub',
    'footer.built': "Built on Cloudflare's free tier · MIT license ·",
    'footer.privacy': 'Privacy',
    'footer.madeBy': 'made by Amiya_desi',
    'audit.chat.minimize': 'Minimize chat',
    'audit.backToTop': 'Back to top',
    'audit.shareTitle': 'Share this audit on X',
    'audit.fixTasksTitle': 'Download one complete evidence-linked Markdown repair report',
    'audit.seoTip': 'SEO reflects observable crawlability, metadata and page-structure checks.',
    'audit.geoTip': 'GEO readiness reflects observable entity, authorship, extractability and source signals.',
    'audit.aeoTip': 'Answer readiness reflects observable structure and extractability, not live citations.',
    'audit.factualChecks': 'Factual checks',
    'audit.extractability': 'Extractability',
    'audit.provenance.fetch': 'Public fetch',
    'audit.provenance.performance': 'CrUX · PageSpeed',
    'audit.provenance.predicted': 'AI/API · Predicted',
    'audit.provenance.parse': 'HTML parse · DNS',
    'audit.disclosure.show': 'Show details',
    'audit.profileDetails': 'Profile, classification evidence and audited pages',
    'audit.actionDetails': 'Evidence and verification',
    'audit.evidenceMap.title': 'Query Evidence Map',
    'audit.evidenceMap.run': 'Run Evidence Map',
    'audit.evidenceMap.refresh': 'Refresh snapshot',
    'audit.evidenceMap.zeroWeight': 'Search snapshots never change the factual score.',
    'audit.monitor.title': 'Weekly evidence monitoring',
    'audit.monitor.body': 'Keep dated search/API snapshots. They do not prove consumer AI citations and never affect the factual score.',
    'audit.monitor.create': 'Create monitoring project',
    'audit.monitor.tokenOnce': 'Shown once. Save it now; GeoScore cannot recover it.',
    'audit.monitor.runDefault': 'Run with hosted API',
    'audit.monitor.runByok': 'Run once with API key',
    'audit.monitor.keyPrivacy': 'Used only for this request. It is cleared immediately and is never stored.',
    'audit.monitor.history': 'Monitoring history',
    'audit.monitor.emailVerified': 'Monitoring email verified. Weekly change alerts are enabled.',
    'audit.sitePass.active': 'Site Pass active until {date}. {count} re-audits left.',
    'audit.sitePass.body': 'Unlock monitoring, full repair-pack download, shareable report, and 3 re-audits.',
    'audit.sitePass.buy': 'Get Site Pass',
    'audit.sitePass.owner': 'Owner session: full product access, no Site Pass needed.',
    'audit.sitePass.downloadLocked': 'Downloading the full repair report requires a Site Pass.',
    'audit.sitePass.monitorLocked': 'Continuous monitoring requires a Site Pass.',
    'modal.type.title': 'Correct site type',
    'modal.type.detected': 'Detected as:',
    'modal.type.placeholder': 'Select the correct site type…',
    'modal.type.apply': 'Apply and re-audit',
    'modal.cancel': 'Cancel',
    'modal.how.title': 'How GeoScore works',
    'modal.how.subtitle': 'A bounded, evidence-first pipeline',
    'modal.how.pipeline': 'Pipeline',
    'modal.how.sources': 'Evidence sources',
    'modal.how.scoring': 'Scoring',
    'modal.how.privacy': 'Privacy',
    'modal.how.pipeline.body': 'Validate the public target, sample at most five pages, build one site profile, run factual checks, calculate coverage/confidence, then stream evidence-backed actions.',
    'modal.how.sources.body': 'HTML, HTTP, DNS and structured data are primary. Optional public providers add provenance-rich evidence and may fail without reducing the score.',
    'modal.how.scoring.body': 'Pass weight is divided by known applicable pass + fail weight. Critical, major and minor failures cap high scores; incomplete coverage/confidence can add lower caps. Predicted output has zero weight.',
    'modal.how.privacy.body': 'No account is required. Only public targets should be submitted. Cached results reduce duplicate work and do not consume fresh-audit quota.',
    'audit.auditing': 'Auditing…',
    'audit.complete': 'Audit complete · {date}',
    'audit.justNow': 'just now',
    'audit.hoursAgo': '{count}h ago',
    'audit.daysAgo': '{count}d ago',
    'audit.cachedTitle': 'Cached result from {date} — start a fresh audit for current data',
    'audit.share': 'Share',
    'audit.shareScore': 'Share score',
    'audit.fixTasks': 'Download full repair report (.md)',
    'audit.export': 'Export PDF',
    'audit.overall': 'Overall',
    'audit.seo': 'SEO',
    'audit.geo': 'GEO readiness',
    'audit.aeo': 'Answer readiness',
    'audit.performance': 'Performance',
    'audit.liveFetch': 'Live fetch',
    'audit.all': 'All',
    'audit.seoFoundation': 'SEO foundation',
    'audit.geoTab': 'GEO + AI',
    'audit.authority': 'Authority',
    'audit.siteIntel': 'Site intelligence',
    'audit.previews': 'Previews + tools',
    'audit.embed.title': 'Add GeoScore to your website',
    'audit.embed.body': 'Embed a live audit badge for any public domain.',
    'audit.embed.action': 'Get embed code',
    'audit.chat.title': 'Ask AI about this audit',
    'audit.chat.biggest': 'What is the biggest issue?',
    'audit.chat.quickWins': 'Which fixes should I do first?',
    'audit.chat.geo': 'How can I improve factual GEO readiness?',
    'audit.chat.product': 'What is GeoScore good for?',
    'audit.chat.pass': 'Is Site Pass a good fit?',
    'audit.chat.placeholder': 'Ask a question about this audit…',
    'audit.chat.ask': 'Ask',
    'audit.chat.error': 'Could not get a response.',
    'audit.chat.network': 'Network error. Please try again.',
    'progress.modules': '{done} / {total} modules',
    'progress.resumed': 'Reusing {count} verified results from the interrupted audit…',
    'progress.fetch': 'Fetching and validating public pages…',
    'progress.schema': 'Extracting structured data and site context…',
    'progress.content': 'Checking content structure and extractability…',
    'progress.authority': 'Checking public entity and authority evidence…',
    'progress.predicted': 'Running a separate predicted visibility simulation…',
    'progress.page': 'Checking page semantics and consistency…',
    'progress.accessibility': 'Checking accessibility patterns in sampled HTML…',
    'progress.crux': 'Fetching real-user performance evidence…',
    'progress.validator': 'Validating the primary page markup…',
    'progress.crawl': 'Checking public crawl-index evidence…',
    'progress.pagespeed': 'Fetching PageSpeed lab data…',
    'status.copied': 'Copied!',
    'status.linkCopied': 'Link copied!',
    'status.building': 'Building…',
    'status.downloaded': 'Downloaded!',
    'status.searching': 'Searching…',
    'status.comparing': 'Comparing…',
    'status.failed': 'Failed. Please try again.',
    'fix.generating': 'Generating a grounded fix pack…',
    'fix.failed': 'Could not load the fix pack. Try again.',
    'fix.show': 'How to fix ▾',
    'fix.hide': 'How to fix ▴',
    'recent.label': 'Recent:',
    'error.publicDomain': 'Only public domains and public HTTP(S) URLs are supported.',
    'error.audit': 'The audit could not complete. Please retry.',
    'common.copy': 'Copy',
    'common.download': 'Download',
    'common.generate': 'Generate',
    'common.output': 'Output',
    'common.optional': 'optional',
    'common.add': 'Add',
    'common.fetch': 'Fetch',
    'common.loading': 'Loading…',
    'common.none': 'None',
    'common.unknown': 'Unknown',
    'tools.title': 'Free SEO tools',
    'tools.subtitle': 'Generate common SEO files and previews in your browser. No signup; form contents stay on this device unless a tool explicitly fetches a public URL.',
    'tools.audit': '← Audit tool',
    'tools.fullAudit': 'Run full audit →',
    'tools.robots.tab': 'robots.txt generator',
    'tools.meta.tab': 'Meta tag generator',
    'tools.serp.tab': 'SERP preview',
    'tools.og.tab': 'Social card checker',
    'tools.sitemap.tab': 'Sitemap XML builder',
    'tools.headers.tab': 'Security headers',
    'tools.schema.tab': 'Schema generator',
    'tools.robots.title': 'robots.txt generator',
    'tools.robots.body': 'Control which paths search engines and AI crawlers may request. Review the generated policy before publishing it.',
    'tools.robots.sitemap': 'Sitemap URL',
    'tools.robots.rules': 'Crawl rules',
    'tools.robots.allow': 'Allow',
    'tools.robots.disallow': 'Disallow',
    'tools.robots.addRule': '+ Add rule',
    'tools.robots.presets': 'AI crawler presets',
    'tools.robots.allowAll': 'Allow all crawlers',
    'tools.robots.blockAi': 'Block listed AI crawlers',
    'tools.robots.blockAll': 'Block everything',
    'tools.robots.generate': 'Generate robots.txt →',
    'tools.meta.title': 'Meta tag generator',
    'tools.meta.body': 'Generate primary metadata, Open Graph fields and social-card tags for one page.',
    'tools.meta.pageTitle': 'Page title',
    'tools.meta.description': 'Meta description',
    'tools.meta.canonical': 'Canonical URL',
    'tools.meta.ogImage': 'Open Graph image URL',
    'tools.meta.ogType': 'Open Graph type',
    'tools.meta.robots': 'Robots',
    'tools.meta.twitter': 'Social handle',
    'tools.meta.generate': 'Generate tags →',
    'tools.meta.output': 'HTML output',
    'tools.serp.title': 'SERP snippet preview',
    'tools.serp.body': 'Preview a typical search result. Search engines may rewrite titles and descriptions.',
    'tools.serp.url': 'URL',
    'tools.serp.date': 'Date',
    'tools.serp.favicon': 'Favicon domain',
    'tools.serp.preview': 'Live preview',
    'tools.serp.defaultDescription': 'Your meta description will appear here. Aim for a concise, accurate summary of the page.',
    'tools.serp.guidance': 'Title and description limits are guidelines, not guarantees.',
    'tools.og.title': 'Social card checker',
    'tools.og.body': 'Check one public page without running a full audit. Preview its share cards and see which core Open Graph tags are missing.',
    'tools.og.fetchUrl': 'Fetch from URL',
    'tools.og.fetchPrivacy': 'GeoScore reads public page metadata for this request only and does not create an audit record.',
    'tools.og.manual': 'or enter manually',
    'tools.og.siteName': 'Site name',
    'tools.og.noImage': 'No image set',
    'tools.og.imageFailed': 'Image failed to load',
    'tools.og.tagsLoaded': 'Tags loaded',
    'tools.og.completeSummary': 'All 4 core Open Graph tags were found.',
    'tools.og.missingSummary': 'Found {found}/4 core Open Graph tags. Missing: {missing}',
    'tools.og.invalidUrl': 'Enter a valid public URL.',
    'tools.og.fetchFailed': 'Could not read this public page. It may block automated requests; you can still enter tags manually.',
    'tools.sitemap.title': 'Sitemap XML builder',
    'tools.sitemap.body': 'Generate a basic sitemap.xml from a list of public URLs.',
    'tools.sitemap.urls': 'URLs',
    'tools.sitemap.onePerLine': 'one per line',
    'tools.sitemap.frequency': 'Change frequency',
    'tools.sitemap.priority': 'Priority',
    'tools.sitemap.lastmod': 'Include today as lastmod',
    'tools.sitemap.generate': 'Generate sitemap →',
    'tools.headers.title': 'Security headers generator',
    'tools.headers.body': 'Build a starter HTTP security-header configuration. Test it against your actual app before deployment.',
    'tools.headers.platform': 'Platform',
    'tools.headers.include': 'Headers to include',
    'tools.headers.cspPreset': 'CSP preset',
    'tools.headers.output': 'Config output',
    'tools.headers.hsts': 'Force HTTPS and reduce downgrade risk',
    'tools.headers.csp': 'Restrict script, style and resource origins',
    'tools.headers.xframe': 'Reduce clickjacking risk from frames',
    'tools.headers.xcontent': 'Disable MIME-type sniffing',
    'tools.headers.referrer': 'Control referrer information sent with requests',
    'tools.headers.permissions': 'Disable browser features the site does not use',
    'tools.headers.crossOrigin': 'Optional COEP, COOP and CORP isolation',
    'tools.headers.strict': 'Strict (recommended starting point)',
    'tools.headers.moderate': 'Moderate (allows inline scripts)',
    'tools.headers.open': 'Open (minimal restrictions)',
    'tools.schema.title': 'Schema markup generator',
    'tools.schema.body': 'Generate a JSON-LD draft. Use only schema types and claims supported by the page.',
    'tools.schema.type': 'Schema type',
    'tools.schema.generate': 'Generate JSON-LD →',
    'tools.schema.output': 'JSON-LD output',
    'tools.schema.validate': 'Validate with:',
    'tools.footer.back': '← Back to GeoScore audit',
    'tools.footer.local': 'Tools run in your browser · form data is not stored',
    'tools.field.required': 'required',
    'tools.schema.faqItems': 'FAQ items',
    'tools.schema.addQuestion': '+ Add question',
    'tools.schema.question': 'Question',
    'tools.schema.answer': 'Answer',
    'tools.serp.titleLong': 'The title may be truncated in some results.',
    'tools.serp.titleShort': 'A more descriptive title may help users understand this page.',
    'tools.serp.descriptionLong': 'The description may be truncated in some results.',
    'tools.serp.descriptionShort': 'Add a concise description that matches the page.',
    'tools.og.defaultTitle': 'Page title',
    'tools.og.defaultDescription': 'Social sharing description',
    'tools.schema.remove': 'Remove item',
    'tools.schema.field.sc-org-name': 'Organization name',
    'tools.schema.field.sc-org-url': 'Website URL',
    'tools.schema.field.sc-org-logo': 'Logo URL',
    'tools.schema.field.sc-org-desc': 'Description',
    'tools.schema.field.sc-org-email': 'Contact email',
    'tools.schema.field.sc-org-phone': 'Phone',
    'tools.schema.field.sc-org-twitter': 'Social profile URL',
    'tools.schema.field.sc-lb-name': 'Business name',
    'tools.schema.field.sc-lb-url': 'Website URL',
    'tools.schema.field.sc-lb-phone': 'Phone',
    'tools.schema.field.sc-lb-email': 'Email',
    'tools.schema.field.sc-lb-addr': 'Street address',
    'tools.schema.field.sc-lb-city': 'City',
    'tools.schema.field.sc-lb-state': 'State / region',
    'tools.schema.field.sc-lb-zip': 'Postal code',
    'tools.schema.field.sc-lb-country': 'Country',
    'tools.schema.field.sc-lb-lat': 'Latitude',
    'tools.schema.field.sc-lb-lng': 'Longitude',
    'tools.schema.field.sc-lb-hours': 'Opening hours (ISO)',
    'tools.schema.field.sc-lb-price': 'Price range',
    'tools.schema.field.sc-art-headline': 'Headline',
    'tools.schema.field.sc-art-author': 'Author name',
    'tools.schema.field.sc-art-date': 'Published date',
    'tools.schema.field.sc-art-modified': 'Modified date',
    'tools.schema.field.sc-art-image': 'Article image URL',
    'tools.schema.field.sc-art-url': 'Article URL',
    'tools.schema.field.sc-art-publisher': 'Publisher name',
    'tools.schema.field.sc-art-publogo': 'Publisher logo URL',
    'tools.schema.field.sc-art-desc': 'Description',
    'tools.schema.field.sc-bc-items': 'Breadcrumb items (Name | URL, one per line)',
    'tools.schema.field.sc-prod-name': 'Product name',
    'tools.schema.field.sc-prod-desc': 'Description',
    'tools.schema.field.sc-prod-image': 'Image URL',
    'tools.schema.field.sc-prod-url': 'Product URL',
    'tools.schema.field.sc-prod-price': 'Price',
    'tools.schema.field.sc-prod-currency': 'Currency',
    'tools.schema.field.sc-prod-avail': 'Availability',
    'tools.schema.field.sc-prod-rating': 'Aggregate rating (1–5)',
    'tools.schema.field.sc-prod-reviews': 'Review count',
    'tools.schema.field.sc-ws-name': 'Site name',
    'tools.schema.field.sc-ws-url': 'Site URL',
    'tools.schema.field.sc-ws-search': 'Search URL pattern',
    'tools.placeholder.path': '/ or /path',
    'tools.placeholder.title': 'A factual page title',
    'tools.placeholder.description': 'A concise summary of this page',
    'tools.placeholder.socialDescription': 'Description for social sharing',
    'tools.placeholder.siteName': 'Your site name',
  };

  const ZH = {
    'app.documentTitle': 'GeoScore — 证据优先的 SEO 与 GEO 审查',
    'tools.documentTitle': 'GeoScore — 免费 SEO 工具',
    'language.label': '语言',
    'language.english': 'English',
    'language.chinese': '中文',
    'nav.skip': '跳到主要内容',
    'nav.free': '免费审查',
    'nav.pricing': 'Site Pass',
    'nav.tools': '免费工具',
    'nav.docs': '文档',
    'nav.how': '工作原理',
    'nav.fresh': '重新审查',
    'hero.eyebrow': '证据优先的 SEO + GEO 审查',
    'hero.title': '检查网站中可验证的 SEO 与 GEO 问题',
    'hero.description': 'GeoScore 根据公开页面证据指出问题并给出修改建议。不同搜索引擎、地区和查询使用的算法各不相同，分数不预测也不保证排名。',
    'hero.limit': '无需注册 · 每小时 2 次新鲜审查 · 监控与下载需 Site Pass',
    'hero.feature.seo.title': '事实型 SEO',
    'hero.feature.seo.body': '可索引性、元数据、结构、Schema 与性能',
    'hero.feature.geo.title': 'GEO 就绪度',
    'hero.feature.geo.body': '实体清晰度、内容可提取性、作者与来源支持',
    'hero.feature.evidence.title': '证据优先',
    'hero.feature.evidence.body': '每项行动都说明页面、发现、修复和复验方式',
    'hero.trust.noTracking': '不建立广告画像',
    'hero.trust.noAccount': '无需账号',
    'hero.trust.open': 'MIT 开源',
    'hero.input.label': '要审查的网站域名或公开 URL',
    'hero.input.placeholder': 'blog.example.com 或 https://example.com/post',
    'hero.audit': '开始审查',
    'hero.try': '试试：',
    'hero.example': '查看示例审查 →',
    'product.eyebrow': '为实际决策设计的 GeoScore',
    'product.badge': '证据优先',
    'product.title': '看清要修什么、为什么修，以及如何复验',
    'product.body': 'GeoScore 把公开页面证据整理成按优先级排序的 SEO 与 GEO 修复计划，并把已观察检查与预测模拟分开，让你可以行动而不是追逐排名承诺。',
    'product.benefit.evidence': '每项发现都关联页面、观察、修复和复验步骤',
    'product.benefit.geo': '检查实体、作者、可提取性和来源支持等事实型 GEO 就绪度',
    'product.benefit.performance': '展示带服务状态的 PageSpeed 与 CrUX 证据',
    'product.recommend.title': '什么时候适合用 GeoScore',
    'product.recommend.body': '适合在改版、内容冲刺或 AI 搜索就绪项目之前做快速基线，尤其适合需要修复队列而不是模糊营销分数的场景。',
    'product.pricing.title': '简单定价',
    'product.pricing.note': '每个 Pass 对应一个域名',
    'product.pricing.free.title': '免费审查',
    'product.pricing.free.price': 'HK$0',
    'product.pricing.free.body': '每小时最多 2 次新鲜公开站审查。持续监控与完整报告下载需要 Site Pass。',
    'product.pricing.pass.title': 'Site Pass',
    'product.pricing.pass.price': '一次性 HK$49',
    'product.pricing.pass.body': '为一个域名解锁持续监控、完整 Markdown 修复包下载、可分享报告和 3 次重新审查。',
    'product.pricing.pass.cta': '购买 Site Pass',
    'product.pricing.checkout': '完成审查后，报告会生成绑定该域名的结账链接。',
    'customApi.summary': '可选：自定义 API',
    'customApi.body': '可选：事实审查完成后，用兼容 API 单次生成查询与答案证据；它绝不会改变事实评分。',
    'customApi.key.label': 'API Key',
    'customApi.key.placeholder': '仅使用一次，绝不保存',
    'customApi.base.label': 'HTTPS Base URL',
    'customApi.base.placeholder': 'https://api.example.com/v1',
    'customApi.model.label': '模型',
    'customApi.model.placeholder': '手动输入模型，或先拉取列表',
    'customApi.fetchModels': '拉取模型',
    'customApi.fetchingModels': '正在拉取模型…',
    'customApi.modelsLoaded': '已加载 {count} 个模型；可以选择，也可以继续手动输入。',
    'customApi.privacy': '开始审查前会清空这三个输入框，且绝不会写入浏览器存储、URL 或报告。',
    'customApi.queued': '自定义 API 已准备好用于审查后的单次证据请求；事实审查不会受到影响。',
    'customApi.sent': '自定义 API 单次请求已发出，浏览器中的配置副本已清空。',
    'customApi.complete': '自定义 API 证据已加入，并与事实评分保持分离。',
    'customApi.error.required': '请填写 API Key、HTTPS Base URL 和模型，或者将三项全部清空。',
    'customApi.error.https': '请输入不含凭据、查询参数和片段的 HTTPS Base URL。',
    'customApi.error.fetch': '无法拉取模型。请检查 Key 和 Base URL 后重试。',
    'customApi.error.emptyModels': 'API 没有返回可用模型 ID；你仍可手动输入模型。',
    'customApi.error.evidence': '自定义 API 的单次证据请求失败；事实审查与评分均未受到影响。',
    'customApi.error.audit': '审查未能完成，因此一次性自定义 API 配置已被丢弃。',
    'semantic.loading': 'AI 加载中…',
    'semantic.ready': 'AI 搜索',
    'meta.title': 'GeoScore 一览',
    'meta.subtitle': '产品事实来自当前部署的 API。',
    'meta.version': '版本',
    'meta.pages': '站点抽样',
    'meta.pages.value': '最多 {count} 个 HTML 页面',
    'meta.modes': '审查模式',
    'meta.checks': '检查注册表',
    'meta.checks.value': '{scoring} 项计分 · {informational} 项信息 · {predicted} 项 Predicted',
    'meta.optional': '可选模块',
    'meta.optional.value': '{count} 项明确标记为未运行',
    'meta.rate': '新审查限额',
    'meta.rate.value': '每 IP / {hours} 小时 {count} 次',
    'meta.license': '许可证',
    'meta.source': '源代码',
    'meta.loading': '正在加载线上产品信息…',
    'meta.unavailable': '暂时无法获取线上产品信息；审查功能仍可使用。',
    'scope.title': '审查范围与限制',
    'scope.pages': '站点模式最多抽样五个公开 HTML 页面；单 URL 模式检查目标页，并可读取首页建立上下文。',
    'scope.evidence': '只有已观察到且适用的检查进入事实分；缺失的提供方数据会显示为未知或错误。',
    'scope.ranking': '建议可以改善页面清晰度、可抓取性和使用体验，但搜索算法各不相同，排名无法保证。',
    'scope.docs': '阅读完整文档 →',
    'scope.subtitle': 'GeoScore 只审查公开 HTTP(S) 站点，并拒绝私有网络、IP 字面量、凭据和自定义端口。',
    'scope.fetch.title': '有限公开抓取',
    'scope.fetch.body': '站点模式抽样首页、About 页面和代表性内页；URL 模式审查目标页，并可读取首页建立上下文。',
    'scope.sources.title': '可选证据源',
    'scope.sources.body': 'PageSpeed、CrUX、W3C Nu、Common Crawl、DNS、证书日志和其他公开 API 可以补充证据。提供方失败只记为未知或错误，不会成为扣分项。',
    'scope.advice.title': '仅供参考，不是专业意见',
    'scope.advice.body': '结果属于 SEO/GEO 信号，不构成法律、财务、合规、渗透测试或专业安全审计结论。',
    'checks.title': 'GeoScore 检查什么',
    'checks.subtitle': '只有已知且适用的事实检查参与就绪度评分；未知、错误和不适用状态不会扣分。',
    'checks.index.title': '可索引性与发现',
    'checks.index.body': 'robots.txt、sitemap、canonical、noindex 指令和公开抓取状态。',
    'checks.page.title': '页面语义',
    'checks.page.body': '标题、描述、层级、语言、链接、图片与跨页面一致性。',
    'checks.schema.title': 'Schema 适配',
    'checks.schema.body': '把 JSON-LD 是否存在，与其类型是否适合当前站点和页面分开判断。',
    'checks.geo.title': '事实型 GEO 就绪度',
    'checks.geo.body': '实体与作者一致性、直接回答、可提取性、声明与来源支持、统计出处和时效性。',
    'checks.performance.title': '性能证据',
    'checks.performance.body': 'PageSpeed 实验室数据和 CrUX 真实用户数据保留来源、状态和部分失败详情。',
    'checks.predicted.title': '预测可见性',
    'checks.predicted.body': 'AI 模拟明确标注为“预测结果”，评分权重为 0，也不会冒充真实引用。',
    'why.title': 'SEO 与 GEO 相互配合',
    'why.body': '搜索与答案系统都需要可抓取页面、清晰实体、可提取答案和有来源支持的声明。GeoScore 把这些可观察信号变成优先修复清单，不虚构业务事实。',
    'report.includes.title': '报告包含什么',
    'report.includes.profile': '先展示站点画像和置信度，再展示分数',
    'report.includes.pages': '展示抽样页面和每项发现的数据来源',
    'report.includes.actions': '页面展示三项优先行动，并可一次下载包含全部失败项的 Markdown 修复报告',
    'report.includes.fixpack': '单项 AI 修复包保留为已记录失败项的可选高级详情',
    'faq.title': '常见问题',
    'faq.subtitle': '关于评分、预测、隐私和限额的简短说明。',
    'faq.free.q': 'GeoScore 免费吗？',
    'faq.free.a': '免费。每小时最多 2 次新鲜审查；查看缓存报告不消耗该额度。持续监控与完整修复报告下载需要 Site Pass。',
    'faq.predicted.q': 'GeoScore 会监控真实 AI 引用吗？',
    'faq.predicted.a': '不会。它审查事实型 SEO/GEO 就绪度，也可能单独展示“预测结果”模拟，但不会声称观察到了第三方答案引擎的实时引用。',
    'faq.score.q': '分数如何计算？',
    'faq.score.a': '已知且适用的通过/失败项先形成原始加权分。critical、major、minor 失败会分别把分类最高分限制在 49、79、94；覆盖率或置信度不足还会进一步限分。低于最低证据阈值时不返回总分。',
    'faq.language.q': '报告使用什么语言？',
    'faq.language.a': '产品界面使用你保存的界面语言；报告默认跟随被测页面语言，并拥有独立保存的中英文切换。',
    'faq.data.q': '会存储哪些数据？',
    'faq.data.a': 'GeoScore 存储公开审查结果以及运行所需的限流/缓存数据。请勿提交机密或私有 URL。',
    'faq.local.q': '能审查 localhost 或私有网络吗？',
    'faq.local.a': '不能。只接受公开域名和公开 HTTP(S) URL。',
    'footer.tagline': '面向公开网站、证据优先的 SEO 与 GEO 审查。',
    'footer.fairUse': '免费审查 · Site Pass',
    'footer.noAccount': '无需账号',
    'footer.noTracking': '不建立广告画像',
    'footer.opensource': '开源',
    'footer.example': '示例审查',
    'footer.github': 'GitHub',
    'footer.built': '基于 Cloudflare 免费额度构建 · MIT 许可证 ·',
    'footer.privacy': '隐私',
    'footer.madeBy': '由 Amiya_desi 制作',
    'audit.chat.minimize': '最小化聊天',
    'audit.backToTop': '返回顶部',
    'audit.shareTitle': '在 X 分享本次审查',
    'audit.fixTasksTitle': '一次下载完整的证据关联 Markdown 修复报告',
    'audit.seoTip': 'SEO 反映可观察的抓取、元数据和页面结构检查。',
    'audit.geoTip': 'GEO 就绪度反映可观察的实体、作者、可提取性和来源信号。',
    'audit.aeoTip': '答案就绪度反映可观察的结构与可提取性，不代表真实引用。',
    'audit.factualChecks': '事实检查',
    'audit.extractability': '可提取性',
    'audit.provenance.fetch': '公开抓取',
    'audit.provenance.performance': 'CrUX · PageSpeed',
    'audit.provenance.predicted': 'AI/API · 预测',
    'audit.provenance.parse': 'HTML 解析 · DNS',
    'audit.disclosure.show': '展开详情',
    'audit.profileDetails': '画像字段、分类证据与审查页面',
    'audit.actionDetails': '证据与复验详情',
    'audit.evidenceMap.title': '查询证据地图',
    'audit.evidenceMap.run': '生成证据地图',
    'audit.evidenceMap.refresh': '刷新快照',
    'audit.evidenceMap.zeroWeight': '搜索快照绝不会改变事实评分。',
    'audit.monitor.title': '每周证据监控',
    'audit.monitor.body': '保留带日期的搜索/API 快照；它们不能证明消费端 AI 引用，也绝不会影响事实评分。',
    'audit.monitor.create': '创建监控项目',
    'audit.monitor.tokenOnce': '只展示一次。请立即保存，GeoScore 无法找回。',
    'audit.monitor.runDefault': '使用托管 API 运行',
    'audit.monitor.runByok': '使用 API Key 单次运行',
    'audit.monitor.keyPrivacy': '仅用于本次请求；提交后立即清空，绝不存储。',
    'audit.monitor.history': '监控历史',
    'audit.monitor.emailVerified': '监控邮箱已验证，每周变化提醒已启用。',
    'audit.sitePass.active': 'Site Pass 有效期至 {date}，剩余 {count} 次重新审查。',
    'audit.sitePass.body': '解锁持续监控、完整修复包下载、可分享报告和 3 次重新审查。',
    'audit.sitePass.buy': '获取 Site Pass',
    'audit.sitePass.owner': '已用站长账号登录：完整功能可用，无需 Site Pass。',
    'audit.sitePass.downloadLocked': '下载完整修复报告需要 Site Pass。',
    'audit.sitePass.monitorLocked': '持续监控需要 Site Pass。',
    'modal.type.title': '纠正站点类型',
    'modal.type.detected': '当前识别为：',
    'modal.type.placeholder': '选择正确的站点类型…',
    'modal.type.apply': '应用并重新审查',
    'modal.cancel': '取消',
    'modal.how.title': 'GeoScore 如何工作',
    'modal.how.subtitle': '有限、证据优先的处理流程',
    'modal.how.pipeline': '流程',
    'modal.how.sources': '证据来源',
    'modal.how.scoring': '评分',
    'modal.how.privacy': '隐私',
    'modal.how.pipeline.body': '验证公开目标，最多抽样五个页面，建立统一站点画像，执行事实检查，计算覆盖率与置信度，再流式返回证据充分的行动项。',
    'modal.how.sources.body': 'HTML、HTTP、DNS 和结构化数据是主要来源。可选公开服务补充带出处的证据，失败时不会降低分数。',
    'modal.how.scoring.body': '通过权重除以已知适用的通过与失败总权重。critical、major、minor 失败会限制高分，覆盖率或置信度不足还会进一步限分；预测结果权重为 0。',
    'modal.how.privacy.body': '无需账号。只能提交公开目标。缓存结果减少重复工作，也不消耗新审查额度。',
    'audit.auditing': '正在审查…',
    'audit.complete': '审查完成 · {date}',
    'audit.justNow': '刚刚',
    'audit.hoursAgo': '{count} 小时前',
    'audit.daysAgo': '{count} 天前',
    'audit.cachedTitle': '这是 {date} 的缓存结果；请重新审查以获取当前数据',
    'audit.share': '分享',
    'audit.shareScore': '分享分数',
    'audit.fixTasks': '下载完整修复报告.md',
    'audit.export': '导出 PDF',
    'audit.overall': '总分',
    'audit.seo': 'SEO',
    'audit.geo': 'GEO 就绪度',
    'audit.aeo': '答案就绪度',
    'audit.performance': '性能',
    'audit.liveFetch': '实时抓取',
    'audit.all': '全部',
    'audit.seoFoundation': 'SEO 基础',
    'audit.geoTab': 'GEO 与 AI',
    'audit.authority': '权威信号',
    'audit.siteIntel': '站点情报',
    'audit.previews': '预览与工具',
    'audit.embed.title': '把 GeoScore 添加到你的网站',
    'audit.embed.body': '为任意公开域名嵌入实时审查徽章。',
    'audit.embed.action': '获取嵌入代码',
    'audit.chat.title': '向 AI 询问本次审查',
    'audit.chat.biggest': '最大的问题是什么？',
    'audit.chat.quickWins': '应该先修复哪些问题？',
    'audit.chat.geo': '如何提高事实型 GEO 就绪度？',
    'audit.chat.product': 'GeoScore 适合做什么？',
    'audit.chat.pass': 'Site Pass 适合我吗？',
    'audit.chat.placeholder': '询问本次审查…',
    'audit.chat.ask': '发送',
    'audit.chat.error': '无法获取回复。',
    'audit.chat.network': '网络错误，请重试。',
    'progress.modules': '{done} / {total} 项',
    'progress.resumed': '正在复用上次中断审计的 {count} 项已验证结果…',
    'progress.fetch': '正在抓取并验证公开页面…',
    'progress.schema': '正在提取结构化数据和站点上下文…',
    'progress.content': '正在检查内容结构和可提取性…',
    'progress.authority': '正在检查公开实体与权威证据…',
    'progress.predicted': '正在运行独立的预测可见性模拟…',
    'progress.page': '正在检查页面语义与一致性…',
    'progress.accessibility': '正在检查抽样 HTML 的无障碍模式…',
    'progress.crux': '正在获取真实用户性能证据…',
    'progress.validator': '正在验证主要页面标记…',
    'progress.crawl': '正在检查公开抓取索引证据…',
    'progress.pagespeed': '正在获取 PageSpeed 实验室数据…',
    'status.copied': '已复制！',
    'status.linkCopied': '链接已复制！',
    'status.building': '正在生成…',
    'status.downloaded': '已下载！',
    'status.searching': '正在搜索…',
    'status.comparing': '正在比较…',
    'status.failed': '失败，请重试。',
    'fix.generating': '正在生成有证据约束的修复包…',
    'fix.failed': '无法加载修复包，请重试。',
    'fix.show': '如何修复 ▾',
    'fix.hide': '如何修复 ▴',
    'recent.label': '最近：',
    'error.publicDomain': '只支持公开域名和公开 HTTP(S) URL。',
    'error.audit': '审查未能完成，请重试。',
    'common.copy': '复制',
    'common.download': '下载',
    'common.generate': '生成',
    'common.output': '输出',
    'common.optional': '可选',
    'common.add': '添加',
    'common.fetch': '获取',
    'common.loading': '正在加载…',
    'common.none': '无',
    'common.unknown': '未知',
    'tools.title': '免费 SEO 工具',
    'tools.subtitle': '在浏览器中生成常用 SEO 文件和预览。无需注册；除非工具明确抓取公开 URL，否则表单内容只留在本机。',
    'tools.audit': '← 审查工具',
    'tools.fullAudit': '运行完整审查 →',
    'tools.robots.tab': 'robots.txt 生成器',
    'tools.meta.tab': 'Meta 标签生成器',
    'tools.serp.tab': 'SERP 预览',
    'tools.og.tab': '社交分享卡片检查',
    'tools.sitemap.tab': 'Sitemap XML 生成器',
    'tools.headers.tab': '安全响应头',
    'tools.schema.tab': 'Schema 生成器',
    'tools.robots.title': 'robots.txt 生成器',
    'tools.robots.body': '控制搜索引擎和 AI 爬虫可以请求哪些路径。发布前请复核生成的策略。',
    'tools.robots.sitemap': 'Sitemap URL',
    'tools.robots.rules': '抓取规则',
    'tools.robots.allow': '允许',
    'tools.robots.disallow': '禁止',
    'tools.robots.addRule': '+ 添加规则',
    'tools.robots.presets': 'AI 爬虫预设',
    'tools.robots.allowAll': '允许所有爬虫',
    'tools.robots.blockAi': '禁止列出的 AI 爬虫',
    'tools.robots.blockAll': '全部禁止',
    'tools.robots.generate': '生成 robots.txt →',
    'tools.meta.title': 'Meta 标签生成器',
    'tools.meta.body': '为单个页面生成主要元数据、Open Graph 字段和社交卡片标签。',
    'tools.meta.pageTitle': '页面标题',
    'tools.meta.description': 'Meta 描述',
    'tools.meta.canonical': 'Canonical URL',
    'tools.meta.ogImage': 'Open Graph 图片 URL',
    'tools.meta.ogType': 'Open Graph 类型',
    'tools.meta.robots': 'Robots',
    'tools.meta.twitter': '社交账号',
    'tools.meta.generate': '生成标签 →',
    'tools.meta.output': 'HTML 输出',
    'tools.serp.title': 'SERP 摘要预览',
    'tools.serp.body': '预览常见搜索结果。搜索引擎可能重写标题和描述。',
    'tools.serp.url': 'URL',
    'tools.serp.date': '日期',
    'tools.serp.favicon': '图标域名',
    'tools.serp.preview': '实时预览',
    'tools.serp.defaultDescription': 'Meta 描述会显示在这里。请用简洁、准确的文字概括页面。',
    'tools.serp.guidance': '标题和描述长度只是参考，不是保证。',
    'tools.og.title': '社交分享卡片检查',
    'tools.og.body': '不运行完整审计，快速读取一个公开页面，预览分享卡片并指出缺少的核心 Open Graph 标签。',
    'tools.og.fetchUrl': '从 URL 获取',
    'tools.og.fetchPrivacy': 'GeoScore 只为本次请求读取公开页面元数据，不创建审计记录。',
    'tools.og.manual': '或手动输入',
    'tools.og.siteName': '站点名称',
    'tools.og.noImage': '未设置图片',
    'tools.og.imageFailed': '图片加载失败',
    'tools.og.tagsLoaded': '标签已加载',
    'tools.og.completeSummary': '4 个核心 Open Graph 标签均已找到。',
    'tools.og.missingSummary': '找到 {found}/4 个核心 Open Graph 标签，缺少：{missing}',
    'tools.og.invalidUrl': '请输入有效的公开 URL。',
    'tools.og.fetchFailed': '无法读取这个公开页面。目标站可能阻止自动请求，你仍可在下方手动输入标签。',
    'tools.sitemap.title': 'Sitemap XML 生成器',
    'tools.sitemap.body': '根据公开 URL 列表生成基础 sitemap.xml。',
    'tools.sitemap.urls': 'URL',
    'tools.sitemap.onePerLine': '每行一个',
    'tools.sitemap.frequency': '更新频率',
    'tools.sitemap.priority': '优先级',
    'tools.sitemap.lastmod': '把今天写入 lastmod',
    'tools.sitemap.generate': '生成 sitemap →',
    'tools.headers.title': '安全响应头生成器',
    'tools.headers.body': '生成 HTTP 安全响应头起始配置。部署前必须在实际应用上测试。',
    'tools.headers.platform': '平台',
    'tools.headers.include': '包含的响应头',
    'tools.headers.cspPreset': 'CSP 预设',
    'tools.headers.output': '配置输出',
    'tools.headers.hsts': '强制 HTTPS，并降低降级攻击风险',
    'tools.headers.csp': '限制脚本、样式和资源的来源',
    'tools.headers.xframe': '降低页面被 iframe 劫持的风险',
    'tools.headers.xcontent': '禁止 MIME 类型嗅探',
    'tools.headers.referrer': '控制请求携带的来源信息',
    'tools.headers.permissions': '禁用站点不使用的浏览器能力',
    'tools.headers.crossOrigin': '可选的 COEP、COOP 与 CORP 隔离',
    'tools.headers.strict': '严格（推荐起点）',
    'tools.headers.moderate': '适中（允许内联脚本）',
    'tools.headers.open': '开放（最少限制）',
    'tools.schema.title': 'Schema 标记生成器',
    'tools.schema.body': '生成 JSON-LD 草稿。只使用页面事实支持的 Schema 类型与声明。',
    'tools.schema.type': 'Schema 类型',
    'tools.schema.generate': '生成 JSON-LD →',
    'tools.schema.output': 'JSON-LD 输出',
    'tools.schema.validate': '验证工具：',
    'tools.footer.back': '← 返回 GeoScore 审查',
    'tools.footer.local': '工具在浏览器中运行 · 不存储表单数据',
    'tools.field.required': '必填',
    'tools.schema.faqItems': 'FAQ 条目',
    'tools.schema.addQuestion': '+ 添加问题',
    'tools.schema.question': '问题',
    'tools.schema.answer': '回答',
    'tools.serp.titleLong': '标题在部分搜索结果中可能被截断。',
    'tools.serp.titleShort': '更具体的标题能帮助用户理解页面。',
    'tools.serp.descriptionLong': '描述在部分搜索结果中可能被截断。',
    'tools.serp.descriptionShort': '请添加与页面一致的简洁描述。',
    'tools.og.defaultTitle': '页面标题',
    'tools.og.defaultDescription': '社交分享描述',
    'tools.schema.remove': '删除条目',
    'tools.schema.field.sc-org-name': '组织名称',
    'tools.schema.field.sc-org-url': '网站 URL',
    'tools.schema.field.sc-org-logo': 'Logo URL',
    'tools.schema.field.sc-org-desc': '描述',
    'tools.schema.field.sc-org-email': '联系邮箱',
    'tools.schema.field.sc-org-phone': '电话',
    'tools.schema.field.sc-org-twitter': '社交资料 URL',
    'tools.schema.field.sc-lb-name': '商家名称',
    'tools.schema.field.sc-lb-url': '网站 URL',
    'tools.schema.field.sc-lb-phone': '电话',
    'tools.schema.field.sc-lb-email': '邮箱',
    'tools.schema.field.sc-lb-addr': '街道地址',
    'tools.schema.field.sc-lb-city': '城市',
    'tools.schema.field.sc-lb-state': '州 / 地区',
    'tools.schema.field.sc-lb-zip': '邮政编码',
    'tools.schema.field.sc-lb-country': '国家',
    'tools.schema.field.sc-lb-lat': '纬度',
    'tools.schema.field.sc-lb-lng': '经度',
    'tools.schema.field.sc-lb-hours': '营业时间（ISO）',
    'tools.schema.field.sc-lb-price': '价格区间',
    'tools.schema.field.sc-art-headline': '文章标题',
    'tools.schema.field.sc-art-author': '作者名称',
    'tools.schema.field.sc-art-date': '发布日期',
    'tools.schema.field.sc-art-modified': '修改日期',
    'tools.schema.field.sc-art-image': '文章图片 URL',
    'tools.schema.field.sc-art-url': '文章 URL',
    'tools.schema.field.sc-art-publisher': '发布者名称',
    'tools.schema.field.sc-art-publogo': '发布者 Logo URL',
    'tools.schema.field.sc-art-desc': '描述',
    'tools.schema.field.sc-bc-items': '面包屑条目（名称 | URL，每行一项）',
    'tools.schema.field.sc-prod-name': '产品名称',
    'tools.schema.field.sc-prod-desc': '描述',
    'tools.schema.field.sc-prod-image': '图片 URL',
    'tools.schema.field.sc-prod-url': '产品 URL',
    'tools.schema.field.sc-prod-price': '价格',
    'tools.schema.field.sc-prod-currency': '货币',
    'tools.schema.field.sc-prod-avail': '库存状态',
    'tools.schema.field.sc-prod-rating': '综合评分（1–5）',
    'tools.schema.field.sc-prod-reviews': '评论数量',
    'tools.schema.field.sc-ws-name': '站点名称',
    'tools.schema.field.sc-ws-url': '站点 URL',
    'tools.schema.field.sc-ws-search': '搜索 URL 模板',
    'tools.placeholder.path': '/ 或 /路径',
    'tools.placeholder.title': '准确描述页面的标题',
    'tools.placeholder.description': '简洁概括当前页面',
    'tools.placeholder.socialDescription': '用于社交分享的描述',
    'tools.placeholder.siteName': '你的站点名称',
  };

  // The converter script is only fetched for Traditional Chinese: locale-bootstrap.js
  // loads it ahead of this file when the page starts in zh-Hant, and
  // ensureTraditional() fetches it when Traditional is first needed later.
  const CONVERTER_URL = (() => {
    // Beside this script, so pages opened from disk find it too.
    try {
      const script = global.document.currentScript;
      return new URL('opencc-cn2t.js', new URL(script.getAttribute('src'), global.document.baseURI)).href;
    } catch { return '/opencc-cn2t.js'; }
  })();
  let converter = null;
  let converterLoading = null;
  let converterAttempts = 0;
  const pendingRoots = new Set();

  function traditionalReady() {
    if (!converter && global.OpenCC?.Converter) converter = global.OpenCC.Converter({ from: 'cn', to: 't' });
    return Boolean(converter);
  }

  function convertTraditional(value) {
    return traditionalReady() ? converter(value) : String(value);
  }

  const ZH_CATALOG = { ...EN, ...ZH };
  let hantCatalog = null;
  const CATALOG = {
    en: EN,
    zh: ZH_CATALOG,
    // Simplified copy stands in until the converter has loaded.
    get 'zh-Hant'() {
      if (!traditionalReady()) return ZH_CATALOG;
      hantCatalog ??= Object.fromEntries(Object.entries(ZH_CATALOG).map(([key, value]) => [key, toTraditional(value)]));
      return hantCatalog;
    },
  };

  function locale(value) {
    const input = String(value || '').toLowerCase();
    if (['zh-hant', 'zh-tw', 'zh-hk', 'tw'].includes(input)) return 'zh-Hant';
    if (['zh-hans', 'zh-cn', 'zh', 'cn'].includes(input)) return 'zh-Hans';
    return 'en';
  }

  function language(value) {
    return locale(value) === 'en' ? 'en' : 'zh';
  }

  function readStorage(key) {
    try {
      const value = global.localStorage?.getItem(key);
      return value ? locale(value) : null;
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try { global.localStorage?.setItem(key, value); } catch { /* storage may be unavailable */ }
  }

  function browserLanguage() {
    const value = global.navigator?.languages?.[0] ?? global.navigator?.language ?? 'en';
    return locale(value);
  }

  let uiLocale = locale(global.SAYORI_INITIAL_LOCALE || readStorage(SHARED_LANGUAGE_KEY) || readStorage(UI_LANGUAGE_KEY) || browserLanguage());

  function interpolate(value, vars) {
    return String(value).replace(/\{([a-zA-Z0-9_]+)\}/g, (_, key) => (
      Object.prototype.hasOwnProperty.call(vars ?? {}, key) ? String(vars[key]) : `{${key}}`
    ));
  }

  function t(key, vars, lang) {
    const selectedLocale = locale(lang ?? uiLocale);
    const selected = selectedLocale === 'zh-Hans' ? 'zh' : selectedLocale;
    const value = CATALOG[selected][key] ?? CATALOG.en[key] ?? key;
    return interpolate(value, vars);
  }

  function getUiLanguage() {
    return language(uiLocale);
  }

  function getUiLocale() {
    return uiLocale;
  }

  function getReportLanguage() {
    const stored = readStorage(REPORT_LANGUAGE_KEY);
    return stored ? language(stored) : null;
  }

  function getReportLocale() {
    return readStorage(REPORT_LANGUAGE_KEY);
  }

  function emit(type, detail) {
    if (typeof global.dispatchEvent !== 'function' || typeof global.CustomEvent !== 'function') return;
    global.dispatchEvent(new global.CustomEvent(type, { detail }));
  }

  function setUiLanguage(value) {
    uiLocale = locale(value);
    writeStorage(UI_LANGUAGE_KEY, uiLocale);
    writeStorage(SHARED_LANGUAGE_KEY, uiLocale);
    if (global.document) {
      global.document.cookie = `sayori_locale=${encodeURIComponent(uiLocale)}; Domain=.sayori.org; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
      global.document.cookie = 'sayori_locale_auto=; Domain=.sayori.org; Path=/; Max-Age=0; SameSite=Lax; Secure';
      apply(global.document, uiLocale);
    }
    emit('geoscore:ui-language-change', { language: language(uiLocale), locale: uiLocale });
    return uiLocale;
  }

  function setReportLanguage(value) {
    const selected = locale(value);
    if (selected === 'zh-Hant') ensureTraditional();
    writeStorage(REPORT_LANGUAGE_KEY, selected);
    emit('geoscore:report-language-change', { language: language(selected), locale: selected });
    return selected;
  }

  function clearReportLanguage() {
    try { global.localStorage?.removeItem(REPORT_LANGUAGE_KEY); } catch { /* ignore */ }
  }

  function apply(root, lang) {
    if (!root?.querySelectorAll) return;
    const selected = locale(lang ?? uiLocale);
    const translate = (selector, attribute, html) => {
      root.querySelectorAll(selector).forEach(element => {
        const key = element.getAttribute(attribute);
        if (!key) return;
        const value = t(key, {}, selected);
        if (html) element.innerHTML = value;
        else if (attribute === 'data-i18n') element.textContent = value;
        else element.setAttribute(attribute.replace('data-i18n-', ''), value);
      });
    };
    translate('[data-i18n]', 'data-i18n', false);
    translate('[data-i18n-html]', 'data-i18n-html', true);
    for (const attribute of ['placeholder', 'aria-label', 'title']) {
      translate(`[data-i18n-${attribute}]`, `data-i18n-${attribute}`, false);
    }
    root.querySelectorAll('[data-language-select]').forEach(select => { select.value = selected; });
    if (selected === 'zh-Hant') applyTraditional(root);
    if (root.documentElement) root.documentElement.lang = selected === 'zh-Hans' ? 'zh-CN' : selected === 'zh-Hant' ? 'zh-Hant' : 'en';
  }

  function bindUiLanguageSelect(root) {
    if (!root?.querySelectorAll) return;
    root.querySelectorAll('[data-language-select]').forEach(select => {
      select.value = uiLocale;
      if (select.dataset.languageBound === 'true') return;
      select.dataset.languageBound = 'true';
      select.addEventListener('change', () => setUiLanguage(select.value));
    });
  }

  function toTraditional(value) {
    return String(value ?? '').split(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|(?:[A-Za-z]:\\|\/)\S+)/g)
      .map(part => /^(?:https?:\/\/|www\.|[A-Za-z]:\\|\/)/.test(part) ? part : convertTraditional(part))
      .join('');
  }

  function toTraditionalMarkdown(value) {
    return String(value ?? '').split(/(```[\s\S]*?```|`[^`\r\n]+`)/g)
      .map(part => part.startsWith('`') ? part : toTraditional(part))
      .join('');
  }

  /** Resolves true once the converter is usable, fetching it on first use. */
  function ensureTraditional() {
    if (traditionalReady()) return Promise.resolve(true);
    if (converterLoading) return converterLoading;
    const doc = global.document;
    if (!doc?.createElement || !doc.head) return Promise.resolve(false);
    converterAttempts += 1;
    converterLoading = new Promise(resolve => {
      const script = doc.createElement('script');
      script.src = CONVERTER_URL;
      script.onload = () => resolve(traditionalReady());
      script.onerror = () => {
        // One retry on a later request; after that the page stays in Simplified.
        if (converterAttempts < 2) converterLoading = null;
        script.remove();
        resolve(false);
      };
      doc.head.appendChild(script);
    }).then(ready => {
      if (ready) convertPending();
      return ready;
    });
    return converterLoading;
  }

  // Text and attributes rendered in Simplified while the converter was loading.
  function convertPending() {
    const doc = global.document;
    const roots = uiLocale === 'zh-Hant' && doc?.body ? [doc.body] : Array.from(pendingRoots);
    pendingRoots.clear();
    for (const root of roots) {
      if (root.isConnected !== false) applyTraditional(root);
    }
    if (uiLocale !== 'zh-Hant' || !doc) return;
    doc.title = toTraditional(doc.title);
    for (const attribute of ['placeholder', 'aria-label', 'title']) {
      doc.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
        const key = element.getAttribute(`data-i18n-${attribute}`);
        if (key) element.setAttribute(attribute, t(key, {}, uiLocale));
      });
    }
  }

  function applyTraditional(root) {
    if (!root?.querySelectorAll) return;
    if (!traditionalReady()) {
      // A zh-Hant page is converted as a whole once the converter arrives.
      if (uiLocale !== 'zh-Hant') pendingRoots.add(root);
      ensureTraditional();
      return;
    }
    const walker = global.document?.createTreeWalker?.(root, global.NodeFilter?.SHOW_TEXT ?? 4);
    if (!walker) return;
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.parentElement?.closest('script,style,code,pre,textarea,input,[data-no-opencc]')) continue;
      node.nodeValue = toTraditional(node.nodeValue);
    }
  }

  if (uiLocale === 'zh-Hant' || locale(readStorage(REPORT_LANGUAGE_KEY)) === 'zh-Hant') ensureTraditional();

  if (uiLocale === 'zh-Hant' && global.MutationObserver && global.document?.body) {
    new global.MutationObserver(records => {
      for (const record of records) {
        for (const node of Array.from(record.addedNodes)) {
          if (node.nodeType === 3) node.nodeValue = toTraditional(node.nodeValue);
          else applyTraditional(node);
        }
      }
    }).observe(global.document.body, { childList: true, subtree: true });
  }

  global.GeoScoreI18n = {
    CATALOG,
    REPORT_LANGUAGE_KEY,
    UI_LANGUAGE_KEY,
    apply,
    bindUiLanguageSelect,
    browserLanguage,
    clearReportLanguage,
    getReportLocale,
    getReportLanguage,
    getUiLocale,
    getUiLanguage,
    language,
    locale,
    applyTraditional,
    ensureTraditional,
    traditionalReady,
    setReportLanguage,
    setUiLanguage,
    t,
    toTraditional,
    toTraditionalMarkdown,
  };

  // Translate a page whose text locale-bootstrap.js is holding back, then show it.
  const pageState = global.document?.documentElement?.dataset;
  if (pageState && 'i18nWait' in pageState) {
    apply(global.document, uiLocale);
    delete pageState.i18nWait;
  }
})(typeof window !== 'undefined' ? window : globalThis);
