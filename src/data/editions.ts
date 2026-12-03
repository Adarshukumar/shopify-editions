/**
 * The Ren//ssance Edition — content catalogue & search index.
 * Author / Owner: Adarsh Kumar · https://github.com/adarshukumar
 * © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
 */
export type LinkKind = 'doc' | 'app' | 'article' | 'dev' | 'learn' | 'hardware' | 'notify' | 'shop';

export interface Feature {
  id: string;
  label: string;
  desc: string;
  link?: LinkKind;
}

export interface Chapter {
  id: string;
  numeral: string;
  title: string;
  tagline: string;
  image: string;
}

export const LINK_TEXT: Record<LinkKind, string> = {
  doc: 'Read help doc',
  app: 'Get app',
  article: 'Read article',
  dev: 'Read dev docs',
  learn: 'Learn more',
  hardware: 'Visit hardware store',
  notify: 'Get notified',
  shop: 'Pre-order now',
};

export const LINK_HREF: Record<LinkKind, string> = {
  doc: 'https://help.shopify.com',
  app: 'https://apps.shopify.com',
  article: 'https://www.shopify.com/blog',
  dev: 'https://shopify.dev',
  learn: 'https://www.shopify.com/editions/winter2026',
  hardware: 'https://hardware.shopify.com',
  notify: '#notify',
  shop: 'https://hardware.shopify.com',
};

export const CHAPTERS: Chapter[] = [
  { id: 'sidekick', numeral: 'I', title: 'Sidekick', tagline: "The AI-powered Shopify expert who's just as obsessed with your business as you are.", image: '/img/sidekick.jpg' },
  { id: 'agentic', numeral: 'II', title: 'Agentic', tagline: 'Sell directly in AI chats with built-in tools that syndicate your products to every AI platform.', image: '/img/agentic.jpg' },
  { id: 'online', numeral: 'III', title: 'Online', tagline: 'Validate store changes with A/B testing and an AI tool that simulates shopping behavior.', image: '/img/online.jpg' },
  { id: 'retail', numeral: 'IV', title: 'Retail', tagline: 'New in-store hardware that provides unwavering reliability.', image: '/img/retail.jpg' },
  { id: 'marketing', numeral: 'V', title: 'Marketing', tagline: 'Grow your sales with a first-of-its-kind product network.', image: '/img/marketing.jpg' },
  { id: 'checkout', numeral: 'VI', title: 'Checkout', tagline: 'Convert customers with personalized checkout experiences and more payment options.', image: '/img/checkout.jpg' },
  { id: 'operations', numeral: 'VII', title: 'Operations', tagline: 'Improve everyday workflows with flexible inventory modeling and trend-spotting analytics.', image: '/img/operations.jpg' },
  { id: 'shop-app', numeral: 'VIII', title: 'Shop app', tagline: 'Reach millions of high-intent shoppers with personalized buying experiences.', image: '/img/shopapp.jpg' },
  { id: 'b2b', numeral: 'IX', title: 'B2B', tagline: 'Take your wholesale business global, discover new retailers, and get paid in more ways.', image: '/img/b2b.jpg' },
  { id: 'finance', numeral: 'X', title: 'Finance', tagline: 'Modern financial tools designed for growing your business and getting that coin.', image: '/img/finance.jpg' },
  { id: 'shipping', numeral: 'XI', title: 'Shipping', tagline: 'Ship confidently and cheetah-fast with more label, partner, and carrier options.', image: '/img/shipping.jpg' },
  { id: 'developer', numeral: 'XII', title: 'Developer', tagline: 'A completely new way to build for commerce with the power of AI.', image: '/img/developer.jpg' },
];

export const FEATURES: Record<string, Feature[]> = {
  sidekick: [
    { id: 'smart-suggestions', label: 'Smart suggestions', desc: 'Sidekick Pulse delivers personalized recommendations and next steps for your business using market trends and data from your store.', link: 'doc' },
    { id: 'custom-app-generation', label: 'Custom app generation', desc: 'Get Sidekick to build custom apps designed specifically for your business needs.', link: 'doc' },
    { id: 'workflow-automations', label: 'Workflow automations', desc: 'Describe the workflow you want to automate, and Sidekick will build it in the Shopify Flow app.', link: 'app' },
    { id: 'custom-analytics-reports', label: 'Custom analytics reports', desc: 'Sidekick can generate custom reports and data visualizations directly in the ShopifyQL query editor.', link: 'doc' },
    { id: 'segmentation-support', label: 'Segmentation support', desc: 'Sidekick can help you build segments or generate them from scratch.', link: 'doc' },
    { id: 'generate-theme-edits', label: 'Generate theme edits', desc: 'Tell Sidekick the specific design updates you want and watch it adjust your theme instantly.', link: 'doc' },
    { id: 'studio-quality-photos', label: 'Studio-quality photos', desc: 'Prompt Sidekick to change image backgrounds, add or remove elements, and expand canvas size.', link: 'doc' },
    { id: 'mobile-image-editor', label: 'Mobile image editor', desc: 'Turn any image into a highly polished product shot with Sidekick using the Shopify mobile app file editor.', link: 'doc' },
    { id: 'email-editing', label: 'Email editing', desc: 'Sidekick can help you edit emails in the Shopify Messaging app email editor.', link: 'doc' },
    { id: 'shortcuts-for-prompts', label: 'Shortcuts for prompts', desc: 'Turn your Sidekick prompts into reusable Skills, then share your favorites with the community and discover new ones to try.', link: 'doc' },
    { id: 'multi-step-task-completion', label: 'Multi-step task completion', desc: 'Partner with Sidekick on more complex tasks now that it can plan, write to-do lists, and take on multiple actions.', link: 'doc' },
    { id: 'voice-powered-mobile-chat', label: 'Voice-powered mobile chat', desc: 'Speak with Sidekick on the go, right in the Shopify mobile app.', link: 'doc' },
  ],
  agentic: [
    { id: 'agentic-storefronts', label: 'Shopify Agentic Storefronts', desc: 'Manage how your brand appears to the millions of users shopping in AI chats. Your products are discoverable right in ChatGPT, Copilot, and Perplexity, with other channels coming soon.', link: 'notify' },
    { id: 'agentic-storefronts-setup', label: 'Agentic Storefronts', desc: 'Set up your data once and Shopify Agentic Storefronts will surface your products to AI chats everywhere.', link: 'doc' },
  ],
  online: [
    { id: 'rollouts', label: 'Test and time your launches with Rollouts', desc: 'Schedule theme changes and A/B test with Rollouts, built directly into the admin.', link: 'doc' },
    { id: 'simgym', label: 'Shopify SimGym app', desc: 'Simulate shopper behavior with AI agents that use data from billions of purchases, and get actionable recommendations before going live.', link: 'app' },
    { id: 'theme-editor-store-details', label: 'Manage store details in the theme editor', desc: 'Make changes to products, collections, markets, metafields, and more, all without leaving your workflow in the theme editor and across the admin.', link: 'doc' },
    { id: 'theme-generation-mobile', label: 'Theme generation on mobile', desc: 'Design your store right from the Shopify mobile app by generating a theme, previewing it, and publishing on the go.', link: 'doc' },
    { id: 'sell-on-wordpress', label: 'Sell on WordPress', desc: 'Turn your WordPress site into an online store by adding products, collections, a cart, and checkout with the Shopify plugin.', link: 'doc' },
    { id: 'tinker', label: 'Introducing Tinker', desc: 'An app where entrepreneurs can play with the latest AI tools in a single place.', link: 'notify' },
  ],
  retail: [
    { id: 'pos-hub', label: 'Not your standard hub', desc: 'The POS Hub gives you the reliability of wired connections with the processing power of a computer.', link: 'shop' },
    { id: 'connections', label: 'Connections that never drop', desc: 'Plug in card readers, printers, and scanners for the strongest, most reliable connection. No pairing required.' },
    { id: 'processing-power', label: 'The only hub with processing power', desc: 'Built-in software keeps data flowing between your hardware and Shopify POS.', link: 'shop' },
    { id: 'pos-scanners', label: 'POS Hub-compatible scanners', desc: 'Choose from newly integrated barcode scanners or a range of HID-compatible scanners that work with the POS Hub, iPad, and Android tablets.', link: 'hardware' },
    { id: 'subscriptions-pos', label: 'Subscriptions on POS', desc: 'Allow customers to sign up for subscriptions in store on your POS using the Shopify Subscriptions app.', link: 'doc' },
    { id: 'quick-count', label: 'Quick count with POS', desc: 'Scan and update inventory directly from your POS to keep stock accurate across channels. Exclusive to POS Pro.', link: 'doc' },
    { id: 'pos-customization', label: 'POS customization in one editor', desc: 'Customize the customer display, smart grid, receipts, and lock screen in a single editor.', link: 'doc' },
    { id: 'uber-direct', label: 'Same-day delivery with Uber Direct', desc: 'Offer fast local delivery for online orders with live tracking using Uber Direct on POS. Exclusive to Plus. US, Canada, and France only.', link: 'app' },
  ],
  marketing: [
    { id: 'product-network', label: 'Shopify Product Network', desc: 'Fill merchandise gaps by choosing to instantly surface products from other Shopify brands in your search, collections, emails, and post-purchase pages, and earn a commission on every sale. US only.', link: 'app' },
    { id: 'shop-campaigns-online', label: 'Shop Campaigns expands to the online store', desc: 'Automatically get promoted on collections, search, and post-purchase pages on other relevant Shopify stores. US only.', link: 'doc' },
    { id: 'sms-marketing', label: 'Shopify Messaging supports SMS marketing', desc: 'Create, schedule, send, and track SMS marketing campaigns in the Shopify Messaging app.', link: 'app' },
    { id: 'forms-translation', label: 'Auto-translation for Shopify Forms', desc: 'Automatically translate forms from English into 19 other languages with the Shopify Forms app.', link: 'doc' },
    { id: 'segmentation-templates', label: 'Improved segmentation template search', desc: 'Browse, search, and filter through a refreshed customer segmentation template library.', link: 'doc' },
  ],
  checkout: [
    { id: 'personalized-shop-button', label: 'Personalized Shop button', desc: 'The last four digits of a customer\u2019s saved card will appear on their Shop Pay button.', link: 'doc' },
    { id: 'checkout-customization-market', label: 'Checkout and accounts customization per market', desc: 'Customize your checkout and customer account pages for different countries and B2B buyers directly in the editor.', link: 'doc' },
  ],
  operations: [
    { id: 'flexible-transfers', label: 'Flexible inventory transfers', desc: 'Receive items from unspecified locations, edit shipments in transit, and accurately handle more real-world inventory scenarios.', link: 'doc' },
    { id: 'quick-sale', label: 'Quick sale in the Shopify mobile app', desc: 'Sell in person instantly with quick sale and accept payments with Tap to Pay or payment links.', link: 'doc' },
    { id: 'apple-watch', label: 'Updated metrics and widgets for Apple Watch', desc: 'Monitor your store from your wrist with quick access to key metrics and customizable widgets.', link: 'doc' },
  ],
  'shop-app': [
    { id: 'dynamic-storefronts', label: 'Dynamic storefronts', desc: 'Automatically personalize your Shop storefront with relevant products for each shopper.', link: 'article' },
    { id: 'deals-feed', label: 'Deals feed', desc: 'Highlight discounts, price drops, and Shop Campaigns in the dedicated Deals feed in Shop.', link: 'article' },
    { id: 'shoppable-videos', label: 'Shoppable videos', desc: 'Add shoppable videos to Shop and AI will optimize their distribution with built-in ranking and recommendations.', link: 'doc' },
    { id: 'customizable-product-pages', label: 'Customizable product pages', desc: 'Design your Shop product pages with custom sections, videos, and branding, then preview how they look before going live.' },
  ],
  b2b: [
    { id: 'collective-global', label: 'Shopify Collective available globally', desc: 'Source and sell other Shopify brands directly from the admin using Shopify Collective, now available in 35 additional countries.', link: 'doc' },
    { id: 'ach-payments', label: 'ACH payments for B2B', desc: 'Accept ACH bank payments at checkout with Shopify Payments, and charge saved accounts directly from the admin. Exclusive to Plus. US only.', link: 'doc' },
    { id: 'suppliers-discover-retailers', label: 'Suppliers can discover retailers', desc: 'Discover and connect with new retail partners using the Shopify Collective retailer directory.', link: 'doc' },
    { id: 'payment-requests-fulfillment', label: 'Payment requests per fulfillment', desc: 'Send a separate payment request for each shipment of a multi-shipment order. Exclusive to Plus.', link: 'doc' },
  ],
  finance: [
    { id: 'capital-flex', label: 'Continuous funding with the Shopify Capital flex account', desc: 'Apply once for ongoing access to funding with Shopify Capital and only pay fees on your outstanding balance. Get replenished funds, subject to approval, as you repay. US only.', link: 'doc' },
    { id: 'balance-transfers', label: 'Automatic transfers in Shopify Balance', desc: 'Set rules in Shopify Balance to automatically split each payout across accounts, such as expenses, inventory, marketing, and savings. US only.', link: 'doc' },
    { id: 'staff-cards', label: 'Staff cards with spend controls', desc: 'Issue Shopify Balance cards to staff and set spend controls. US only.', link: 'doc' },
  ],
  shipping: [
    { id: 'fedex-returns', label: 'FedEx return labels', desc: 'Create, send, and track FedEx return labels in the Shopify admin with discounted pay-on-scan rates. US only.', link: 'doc' },
    { id: 'default-package', label: 'Default package per variant', desc: 'Set a default package for each variant to get more accurate shipping rates at checkout and buy labels faster for single-item orders.', link: 'doc' },
    { id: 'custom-sender', label: 'Custom sender name on labels', desc: 'Choose the sender name that appears on your shipping labels to protect privacy, satisfy legal requirements, and keep gifts discreet.' },
  ],
  developer: [
    { id: 'build-commerce-agents', label: 'Build commerce agents', desc: 'Bring native shopping into AI conversations with access to the Shopify Catalog API and Checkout MCP, all from the new Dev Dash.', link: 'dev' },
    { id: 'catalog-for-all', label: 'Shopify Catalog for all', desc: 'Search billions of products across Shopify merchants using MCP tools or REST\u2014and soon, select partners can access a direct catalog feed.', link: 'dev' },
    { id: 'checkout-kit-web', label: 'Checkout Kit for web', desc: 'Bring a merchant\u2019s checkout to any agentic flow in a browser with a JS library that renders in a pop-up or a new tab\u2014also available in Swift, Android, and React Native.', link: 'dev' },
    { id: 'sidekick-recommends-apps', label: 'Sidekick recommends apps', desc: 'Merchants can find and install apps directly in Sidekick, with Built for Shopify apps receiving higher prioritization and clear badges.', link: 'learn' },
    { id: 'sidekick-app-extensions', label: 'Sidekick app extensions', desc: "Build Sidekick app extensions that let merchants access your app's data and invoke app actions from Sidekick.", link: 'dev' },
    { id: 'mcp-support', label: 'Build with full MCP support', desc: 'Code faster with Shopify Dev MCP that validates every API call in real-time, catches errors before you see them, and generates production-ready code.', link: 'dev' },
    { id: 'admin-intents', label: 'Seamless workflows with the Admin Intents API', desc: 'Launch admin workflows for creating, editing, and managing Shopify resources with a single line of code.', link: 'article' },
    { id: 'bulk-operations', label: 'Faster bulk operations', desc: "Shopify's bulk operations API now supports all Admin API mutations, accepts 100MB files, and runs up to five concurrent operations.", link: 'dev' },
    { id: 'metafields-metaobjects', label: 'Improved metafields and metaobjects', desc: 'Metafields and metaobjects render faster on storefronts, support richer query filtering, allow higher entry limits, and more.', link: 'dev' },
    { id: 'tangle', label: 'Introducing Tangle', desc: 'Build ML and data pipelines collaboratively with an open-source experimentation platform that comes with a powerful visual editor.', link: 'learn' },
    { id: 'shop-minis-sdk', label: 'Shop Minis SDK', desc: 'Build Shop Minis to create immersive shopping experiences, such as virtual try-on and live shopping, and distribute them directly to Shop app users.', link: 'learn' },
    { id: 'pos-storage-api', label: 'POS Extensions Storage API', desc: 'Reduce API calls and improve performance with persistent, namespaced storage inside the POS app.', link: 'dev' },
  ],
};

export const IMPROVEMENTS: Record<string, { label: string; desc: string }[]> = {
  sidekick: [
    { label: 'Wide-mode', desc: 'Sidekick goes full screen so you can tackle complex tasks with more room to work.' },
    { label: 'App discovery', desc: 'Sidekick can help you find, compare, and install apps.' },
    { label: 'Target selection', desc: 'Sidekick gives contextual answers when clicking on specific areas of the admin.' },
    { label: 'Better memory', desc: 'Sidekick remembers your chats and unique user preferences.' },
    { label: 'Quick company creation', desc: 'Sidekick can easily create B2B companies.' },
    { label: 'Money management', desc: 'Sidekick checks your Shopify Balance and can make transfers with your approval.' },
    { label: 'Block generation for all themes', desc: 'Sidekick can create custom blocks in any theme from the Shopify Theme Store.' },
  ],
  online: [
    { label: 'Over 250 Horizon theme improvements', desc: 'Get new animations, interactive sections, faster performance, and more when using Horizon.' },
    { label: '2048 variants per product', desc: 'Create products with up to 2048 variants to manage and merchandise more diverse catalogs.' },
    { label: 'Unlisted product status', desc: 'Hide products from search results, collections, and more, while keeping them accessible with a direct URL.' },
    { label: 'Collections improvements', desc: 'Duplicate collections and exclude products from smart collections using conditional logic.' },
    { label: 'Automatic discounts for eligible customers', desc: 'Run targeted promotions by creating automatic discounts that target specific customers, such as VIPs.' },
    { label: 'Compare-at prices in catalogs', desc: 'Set up compare-at prices directly in your admin without CSV imports or APIs.' },
    { label: 'Combine bundle options', desc: 'Combine options, such as size and length, in the Shopify Bundles app.' },
    { label: 'Unit pricing for all', desc: 'Display prices by weight, volume, length, or quantity in metric, imperial, or counts, now available globally.' },
    { label: 'Vibe code with Lovable', desc: 'Spin up a Shopify store using Lovable that includes products, inventory, analytics, checkout, and more.' },
    { label: 'AI-powered domain discovery', desc: 'Get suggestions for unique and available domain names from AI. English only.' },
    { label: 'Improved theme discovery', desc: 'Find a theme with improved search, more precise industry filters, and templates with less manual setup.' },
    { label: 'AI-generated theme before signup', desc: 'Describe what you want to sell and AI will generate a custom store, even without a Shopify account.' },
    { label: 'Autofill passcode on iOS 26', desc: "Customers can sign into their account without leaving the browser using Apple's iOS 26 passcode autofill." },
    { label: 'Faster customer login with Shop', desc: 'Let recognized Shop users sign in to any Shopify store with one tap.' },
    { label: 'Customer sign-in with social accounts', desc: 'Let customers sign in to your store with Google or Facebook.' },
    { label: 'Customers can edit their email addresses', desc: 'Allow customers to change their email addresses themselves in their account using a one-time passcode verification.' },
    { label: 'Customizable sign-in copy', desc: 'Change the text on your customer sign-in and one-time-passcode pages in the theme content editor.' },
  ],
  retail: [
    { label: 'Markets for retail', desc: 'Set unique prices and publish products per retail location and online. Exclusive to POS Pro.' },
    { label: 'Retail payments in more countries', desc: 'Accept in-person payments, including Tap to Pay on iPhone and Android, in Luxembourg, Switzerland, and the Czech Republic.' },
    { label: 'QR code payments', desc: 'Let customers pay in store with iDeal, Swish, Twint, Mobilepay, and USDC by scanning a QR code and completing checkout on their phone.' },
    { label: 'Tap to Pay in more countries', desc: 'Let customers Tap to Pay on iPhone in Germany, Ireland, Spain, and New Zealand.' },
    { label: 'Cartes Bancaires accepted on POS', desc: 'Accept Cartes Bancaires (CB) branded cards from your POS in France.' },
    { label: 'Receive transfer shipments in-store', desc: 'Accept or reject transfers in store using the Transfers POS extension. Exclusive to POS Pro.' },
    { label: 'Customizable return receipts', desc: 'Create custom return and exchange receipts with your return policy, logo, and contact information using the Liquid editor.' },
    { label: 'Better in-progress return visibility', desc: 'Accurately track in-progress returns in your POS and easily cancel unfulfilled items.' },
    { label: 'Refund selections on POS', desc: 'Choose between original payment, gift card, or store credit on a dedicated refund screen.' },
  ],
  marketing: [
    { label: 'Target all audiences in one Shop Campaign', desc: 'Launch a single Shop Campaign for all audiences rather than choosing between acquisition or win back. US and Canada only.' },
    { label: 'Shop Campaigns on more channels', desc: 'Get promoted in new ad channels, including X, Snapchat, and Bing, and only pay when customers convert. US only.' },
    { label: 'Segment customers with product categories', desc: 'Create customer segments based on product categories that they have viewed or purchased.' },
    { label: 'Improved email customer segmentation', desc: 'Strategically target customers with intuitive segment selection and recommendations in the Shopify Messaging app.' },
    { label: 'Dynamic product sections in emails', desc: 'Automatically display your best selling products or specific collections when creating emails in the Shopify Messaging app.' },
    { label: 'Calendar view for messaging', desc: 'Schedule marketing emails and SMS in the planner and create campaigns using the recommendations section in the Shopify Messaging app.' },
    { label: 'Shopify Forms marketing consent', desc: 'Decide how you collect marketing consent per form with the Shopify Forms app.' },
    { label: 'Web pixels on customer accounts', desc: 'Run web pixels and first-party analytics on customer account pages to get more visibility into post-purchase behavior.' },
  ],
  checkout: [
    { label: 'Shop Pay Installments in the UK', desc: "Offer Shop Pay's Buy Now, Pay Later in the UK with terms up to 24 months." },
    { label: 'Shop Pay works with Global-e', desc: 'Use Shop Pay in every market, with domestic orders handled by Shopify Payments and international orders processed by Global-e.' },
    { label: 'Apple Pay in Shop Pay', desc: 'Apple Pay is now available as a payment method in Shop Pay.' },
    { label: 'Reminders for Shop Pay subscriptions', desc: 'Shop Pay automatically notifies subscribers before their payment method expires.' },
    { label: 'Switch to Shopify Payments with zero downtime', desc: 'Move from third-party payment processors to Shopify Payments without interrupting checkout.' },
    { label: 'Streamlined Shopify Payments onboarding', desc: 'Set up Shopify Payments faster with localized forms, clear guidance, fewer requirements, and help from AI to fill out forms.' },
    { label: 'More payment methods in France', desc: 'Accept cross-border payments in France from Bancontact in Belgium, iDEAL in the Netherlands, Twint in Switzerland, Blik and Przelewy24 in Poland, MobilePay in Denmark, and EPS in Austria.' },
    { label: 'Klarna in more countries', desc: 'Let customers use Klarna on Shopify Payments in Belgium, Denmark, Finland, France, Switzerland, Czechia, Ireland, and Portugal.' },
  ],
  operations: [
    { label: 'AI-enhanced chargeback management', desc: 'Auto-generate dispute summaries that include key factors like delivery tracking and your policies.' },
    { label: 'Password-free login', desc: 'Set up passkeys to access your store securely with your fingerprint, face, or PIN.' },
    { label: 'Heatmaps in analytics', desc: 'View data as a heatmap across two variables, such as sales by hour and day of the week to spot your highest selling time.' },
    { label: 'Customizable top items in analytics', desc: 'Get a flexible view of reports by configuring the number of items displayed in visualizations, no longer limited to five.' },
    { label: 'Bot filtering in analytics', desc: 'Exclude bot traffic for more accurate conversion rates and cleaner data.' },
    { label: 'Comprehensive inventory history', desc: 'Access full inventory adjustment history with the removal of the 180-day cap.' },
    { label: 'Precise date and time controls for analytics', desc: 'Monitor flash sales and product drops with filters that show data down to the minute.' },
    { label: 'Flash sales with multi-location inventory', desc: 'Run flash sales without overselling using inventory from multiple locations.' },
    { label: 'Single-view analytics for multiple stores', desc: 'See organization-wide performance in one view, then filter by store and compare metrics. Exclusive to Plus.' },
    { label: 'Bin locations in the Order Printer app', desc: 'Pick orders faster by assigning bin locations to each SKU using a CSV or the bulk editor in the Order Printer app.' },
    { label: 'More order filtering capabilities', desc: 'Filter orders by custom metafields, total value, and weight for smarter fulfillment workflows in admin.' },
    { label: 'Edit unfulfilled orders with duties', desc: 'Duties, taxes, and totals recalculate automatically when making changes to unfulfilled orders.' },
    { label: 'Smarter safeguards for inventory updates', desc: 'Prevent accidental overrides when you save bulk edits with color-coded changes, a warning, and a confirmation step.' },
    { label: 'Discounts on fulfilled items', desc: 'Issue refunds by applying discounts to fulfilled products for accurate taxes and reporting.' },
    { label: 'Preview workflow results in Flow', desc: 'Test workflows in the Shopify Flow app before going live and adjust logic without impacting real store data.' },
    { label: 'Redesigned Flow editor', desc: 'Build large automations in the Shopify Flow app with more workspace in the vertical layout.' },
    { label: 'Cancel workflow runs in Flow', desc: 'Stop automations by cancelling a run or multiple runs in the Shopify Flow app.' },
    { label: 'Store credit email notifications', desc: 'Notify customers when store credit has been issued with a customizable email.' },
    { label: 'Enhanced Managed Markets', desc: 'Sell internationally with instant compliance checks, faster payouts, and full Harmonized System code control. US only.' },
  ],
  'shop-app': [
    { label: 'Better product discovery in Shop Minis', desc: 'Your products automatically appear in immersive experiences, such as virtual try-on and outfit tracking, for relevant shoppers.' },
    { label: 'Order tracking in 21 more countries', desc: 'Shoppers can track purchases in Germany, France, Italy, Spain, New Zealand, Mexico, Switzerland, Denmark, Belgium, Sweden, Norway, Poland, Romania, Portugal, Lithuania, the Czech Republic, the Netherlands, Austria, Finland, Estonia, and Latvia.' },
  ],
  b2b: [
    { label: 'Store credit for B2B', desc: 'Issue store credit to company locations from their location profile or when refunding orders.' },
    { label: 'Pickup in store for B2B', desc: 'Let B2B customers select pick up as a delivery option at checkout.' },
    { label: 'Dynamic payment terms and deposits', desc: 'Use third-party or custom apps powered by Shopify Functions to set dynamic payment terms and deposit requirements. Exclusive to Plus.' },
    { label: 'Create rules for order review', desc: 'Set dynamic rules to determine which orders need review based on conditions like order values and products, using apps powered by Shopify Functions. Exclusive to Plus.' },
    { label: 'New B2B-compatible apps', desc: 'Offer quote requests, custom buyer roles, shopping lists, and more using 11 apps compatible with B2B.' },
    { label: 'Instant product imports for retailers', desc: 'Create public price lists that let retailers import products into their stores without waiting for approval on Shopify Collective.' },
    { label: 'ERP systems integration', desc: 'Sync companies, orders, and payment terms to NetSuite, BrightPearl, Fulfil, Sage, or Acumatica using pre-built integrations by Patchworks, Fulfil, and Kensium.' },
    { label: 'Improved product import for retailers', desc: 'Publish imported products to all channels by default on Shopify Collective.' },
    { label: 'Shopify and EDI workflows connect', desc: 'Sync EDI purchase orders from Crstl and SPS Commerce directly with your admin as draft orders, using pre-built integrations.' },
    { label: 'Horizon themes work with B2B', desc: 'All Horizon themes support built-in volume pricing, quantity rules, and quick order lists.' },
  ],
  finance: [
    { label: 'Shopify Capital in more European countries', desc: 'Access fast funding with adjustable repayment terms in the Netherlands, Spain, and Ireland with Shopify Capital.' },
    { label: 'Track international profit margins', desc: 'Compare actual and estimated costs by market, including duties, taxes, and shipping adjustments.' },
    { label: 'Credits on USDC transactions', desc: 'Earn automatic credits on every order paid with USDC, which appear in your order timeline and payouts\u2014paid in fiat or USDC on settlement. US, Mexico, and Hong Kong only.' },
    { label: 'Same-day ACH transfers', desc: 'Send money from your Shopify Balance account by 1pm ET to have transfers arrive the same business day. US only.' },
    { label: 'Unified card dispute', desc: 'File and track disputes directly from both Shopify Balance and Shopify Credit transactions lists in a clear, self-serve flow. US only.' },
    { label: 'Increased Shopify Credit rewards cap', desc: 'Earn 3% cashback on up to $250,000 in eligible purchases on your top spend category annually, and 1% after with Shopify Credit. Earn 1% for all other eligible categories. US only.' },
    { label: 'Dynamic credit limits', desc: 'Get access to a credit limit that automatically adjusts based on your sales, utilization, and repayments with Shopify Credit. US only.' },
    { label: 'Add checks in Shopify Balance', desc: 'Add checks directly to your Shopify Balance account using the Shopify mobile app with no fees. US only.' },
    { label: 'Real-time fraud alerts for Shopify cards', desc: 'Get SMS fraud alerts for suspicious activity on Shopify Balance and Shopify Credit. US only.' },
  ],
  shipping: [
    { label: 'More logistics partners', desc: 'Choose from more third-party fulfillment partners, including Amazon, Bigblue, DHL, GoBolt, and Mayple, and track performance in the Shopify Fulfillment Network.' },
    { label: 'Expanded US and Canada cross-border labels', desc: 'Buy DHL Express Delivered Duty Paid (DDP) or Delivered Duty Unpaid (DDU) and Canada Post DDP labels in Canada, and buy DHL eCommerce DDU labels in the US\u2014directly in the admin.' },
    { label: 'More global shipping carriers', desc: 'Buy shipping labels directly in the admin for Royal Mail in the UK, Australia Post in Australia, and DHL Express in Canada.' },
    { label: 'In-progress fulfillment status', desc: 'Mark orders as in progress, add timeline notes, run bulk actions, and manage statuses in a redesigned fulfillment card.' },
  ],
  developer: [
    { label: 'Improved discovery for Built for Shopify apps', desc: 'Built for Shopify apps are featured more prominently on the Shopify App Store homepage and in recommendation sections.' },
    { label: '60-day grace period on Built for Shopify', desc: 'Get 60 days to resolve issues across all automated criteria failures while retaining your Built for Shopify badge.' },
    { label: 'Improved theme discovery', desc: 'Themes are more discoverable with embedded demos and smarter filters.' },
    { label: 'Clearer app store requirements', desc: 'Get your app review-ready faster with streamlined requirements and clearer documentation.' },
    { label: 'Regional admin performance data optimization', desc: 'Access regional Web Vitals data to pinpoint slowdowns and optimize your app to deliver faster admin experiences.' },
    { label: 'Binary testing in Shopify Functions', desc: 'Build tests from real production data and catch breaking changes before they hit production when you migrate from JavaScript to Rust.' },
    { label: 'Shopify Dev MCP supports Hydrogen and Shopify API', desc: 'Access documentation for Hydrogen and Storefront API in the Dev MCP to build headless Shopify stores with AI coding tools such as Cursor or Claude Code.' },
    { label: 'Liquid support in Shopify Dev MCP', desc: 'Validate Liquid code in Shopify Dev MCP to catch errors before deployment.' },
    { label: 'Shopify Dev MCP supports POS UI extensions', desc: 'Build POS UI extensions faster with AI using Shopify Dev MCP, which pulls right from the POS dev docs, generates valid code, and cuts errors.' },
    { label: 'Shopify Functions replace Scripts in 2026', desc: 'In June 2026, Shopify Functions will replace Scripts with faster execution and increased parity for a safer migration.' },
    { label: 'Dev Assistant supports all of Shopify', desc: "Get access to the full developer platform with the upgraded Dev Assistant, which surfaces targeted documentation and code examples based on what you're trying to build." },
    { label: 'Enhanced security with token expiry', desc: 'Use expiring tokens to make your app more secure with OAuth 2.0-compliant token refresh, including programmatic exchange for existing non-expiring tokens.' },
    { label: 'Enhanced Dev Console', desc: 'Clean up dev previews, uninstall apps, and open the Dev Dashboard directly from the console.' },
    { label: 'Multi-environment theme commands', desc: 'Execute theme commands in the CLI for multiple environments simultaneously, enabling bulk operations across different stores.' },
    { label: 'Polaris unified UI components expand to POS', desc: 'Build POS extensions with Polaris web components using a standardized, web-component-based UI system.' },
    { label: 'Discount code rejection with Shopify Functions', desc: 'Use Shopify Functions to reject discount codes and include an associated custom message displayed at checkout.' },
    { label: 'Unlisted product status value', desc: 'Build support for the unlisted product status to hide products from search results, collections, and more, while keeping them accessible with a direct URL.' },
    { label: 'Combine bundle options with the Admin API', desc: 'Use the Admin API to let merchants combine bundle options, such as size and length, into one selection.' },
    { label: 'Due on fulfillment terms for pre-orders', desc: 'Pre-order apps support customers paying a deposit at checkout and the remaining balance when the order is fulfilled.' },
    { label: 'New code editor for themes', desc: 'Get Liquid code editing with multi-file search, syntax highlighting, intelligent autocomplete, keyboard shortcuts, side-by-side version diffs, and more.' },
    { label: 'Storefront MCP works with Hydrogen stores', desc: 'Use Storefront MCP with Hydrogen to build agents that can tailor recommendations, assist with cart building, and hand off to checkout.' },
    { label: 'AI discovery for headless stores', desc: 'Headless stores are discoverable in AI chats like ChatGPT and Perplexity by automatically being part of the Shopify Catalog.' },
    { label: 'Nested cart lines', desc: 'Build support for merchants to nest cart lines in cart, checkout, and post-purchase views for product add-ons, such as extended warranties.' },
    { label: 'Native wallet buttons before checkout', desc: 'Add Shop Pay and Apple Pay wallet buttons on PDP and Cart pages in mobile apps using the Checkout Kit.' },
    { label: 'Discount eligibility context field', desc: 'Natively support targeted automatic discounts for customer segments, like VIP, without needing Shopify Scripts.' },
    { label: 'Payment requirement removed on subscriptions', desc: 'Import existing subscribers via API, even if their payment method is missing or expired\u2014just collect or update the details later.' },
    { label: 'POS UI extensions for cart line items', desc: 'Add contextual actions to an individual POS cart line item, such as dynamic bundles.' },
    { label: 'Variant customization on POS', desc: 'Sell customizable products in person by adding the same variant to the cart with different configurations, which you can see split into distinct lines.' },
    { label: 'More POS UI extension tools', desc: 'Build POS UI extensions faster with stable hot reloading, clear in-app build errors, QR deep links, and a new in-app dev console.' },
    { label: 'POS UI extensions open native screens', desc: 'Open native POS products, orders, customers, draft orders, and staff details in modals that respect staff permissions right in UI extensions.' },
    { label: 'Cart Transform Function API on POS', desc: 'Use this API to let the POS dynamically expand, merge, or update cart lines for bundles, custom pricing, and rich cart customization.' },
    { label: 'Customize subscriptions with POS UI Extensions', desc: 'Add and manage subscriptions with detailed line item data using the Cart APIs in POS UI Extensions 2025-10.' },
    { label: 'Transfers API', desc: 'Model real-world transfers, including those from locations not tracked in Shopify, with the Transfers API.' },
    { label: 'Return APIs with payment reference', desc: 'Simplify reconciliation for returns through a direct reference to the transaction with the Return API.' },
    { label: 'Customer Account API supports third-party apps', desc: 'Use Shopify customer authentication to give customers a unified sign-in experience and securely access customer data.' },
    { label: 'Store credit refunds in returns API', desc: 'Refund to store credit through the return and order cancellation APIs, even when store credit was not the original payment method.' },
    { label: 'ShopifyQL API for Shopify Analytics', desc: 'Build analytics features faster by querying thousands of combinations of Shopify Analytics metrics and dimensions.' },
    { label: 'Returns processing API', desc: 'Control when return sales are recorded in Shopify using a new processing mutation.' },
    { label: 'Improved onboarding flows with App Bridge', desc: 'Use shopify.app.extensions() to check which of your checkout and customer account extensions are active.' },
    { label: 'Inventory adjustments reference', desc: 'Add referenceDocumentUri to adjustments to show your app in admin history, create audit-ready trails, and trace changes to its source.' },
    { label: 'Payment terms and deposit configurations', desc: 'Use the paymentTermsSet operation in Shopify Payment Customization Functions to dynamically change payment terms and deposit requirements. Exclusive to Plus.' },
    { label: 'Order review operation in Shopify Functions', desc: 'Determine which B2B orders require review based on specific conditions using the orderReviewAdd operation in payment customization. Exclusive to Plus.' },
  ],
};

export const DEV_GROUPS: { title: string; ids: string[] }[] = [
  { title: 'Agentic Commerce', ids: ['build-commerce-agents', 'catalog-for-all', 'checkout-kit-web'] },
  { title: 'Sidekick', ids: ['sidekick-recommends-apps', 'sidekick-app-extensions'] },
  { title: 'Platform + Tools', ids: ['mcp-support', 'admin-intents', 'bulk-operations', 'metafields-metaobjects', 'tangle'] },
  { title: 'Storefronts + Extensions', ids: ['shop-minis-sdk', 'pos-storage-api'] },
];

export const SKILLS: { cmd: string; desc: string; votes: number }[] = [
  { cmd: '/editions', desc: 'Walk me through the latest Editions updates most relevant to my store.', votes: 533 },
  { cmd: '/seo-optimization', desc: 'Take my top-selling product and optimize it for SEO.', votes: 82 },
  { cmd: '/monthly-snapshot', desc: "Analyze my store's performance for the last 30 days.", votes: 12 },
  { cmd: '/promo-setup', desc: 'Set up a complete promotion campaign.', votes: 7 },
  { cmd: '/retention-check', desc: 'Help me understand my customer retention and repeat purchase patterns.', votes: 9 },
  { cmd: '/win-back', desc: "Create a customer segment to re-engage customers who've gone quiet.", votes: 14 },
  { cmd: '/inventory-check', desc: 'Analyze my inventory and flag what needs attention.', votes: 21 },
  { cmd: '/brand-image', desc: 'Create a beautiful lifestyle image for Instagram featuring my top products.', votes: 6 },
  { cmd: '/email-campaign', desc: 'Build an effective email marketing campaign.', votes: 18 },
  { cmd: '/marketing-mix', desc: 'Help me optimize my ad spend by analyzing channel performance.', votes: 5 },
  { cmd: '/product-deep-dive', desc: 'Analyze my top-selling product with a full performance picture and a high-impact recommendation.', votes: 11 },
  { cmd: '/checkout-drops', desc: 'Find out why customers are abandoning at checkout.', votes: 8 },
  { cmd: '/bundle-finder', desc: 'Discover which products I should bundle together to increase average order value.', votes: 19 },
  { cmd: '/discount-strategy', desc: "Analyze how my discount codes are actually performing and if I'm leaving money on the table.", votes: 4 },
  { cmd: '/build-collections', desc: 'Organize my products into smart collections that help customers find what they want.', votes: 9 },
  { cmd: '/social-posts', desc: 'Create social media content to promote my top-selling product.', votes: 13 },
  { cmd: '/return-patterns', desc: 'Analyze my returns and refunds to find patterns that are costing me money.', votes: 3 },
  { cmd: '/new-buyer', desc: 'Set up an automated welcome email sequence to convert first-time buyers into repeat customers.', votes: 10 },
  { cmd: '/gift-guide', desc: 'Create a gift guide with a dedicated landing page.', votes: 7 },
  { cmd: '/go-global', desc: 'Analyze if I should expand internationally and help me set it up.', votes: 2 },
];

export const APP_PROMPTS: string[] = [
  'Create an app that recommends which products I need to reorder.',
  'Create a task tracker for my whole team.',
  'Create an app that checks returns and cancellation eligibility for orders.',
  'Create an event prep app that generates discounted checkout links for selected products.',
  'Create a bulk B2B company importer that uploads companies from a CSV file.',
];

export const HUB_SPECS: { tag: string; text: string }[] = [
  { tag: 'MFi', text: 'Compatible with iPad via MFi Authentication Coprocessor' },
  { tag: 'CPU', text: 'Performance powered by ARM Cortex-A7 MPU with built-in data security' },
  { tag: 'Health', text: 'Built-in health monitoring with automatic fault recovery' },
  { tag: 'Updates', text: 'Automatic firmware updates' },
  { tag: 'Ports', text: 'Rock-solid connectivity with 3 USB-A ports and 1 USB-C port' },
];

export const EDITIONS: { season: string; name: string; href: string; current?: boolean }[] = [
  { season: "Fall '26", name: 'Exponential', href: 'https://www.shopify.com/editions/fall2026' },
  { season: "Spring '26", name: 'Everywhere', href: 'https://www.shopify.com/editions/spring2026' },
  { season: "Winter '26", name: 'Renaissance', href: 'https://www.shopify.com/editions/winter2026', current: true },
  { season: "Summer '25", name: 'Horizons', href: 'https://www.shopify.com/editions/summer2025' },
];

export interface SearchItem {
  id: string;
  chapter: string;
  chapterTitle: string;
  numeral: string;
  label: string;
  desc: string;
  anchor: string;
}

export const SEARCH_INDEX: SearchItem[] = (() => {
  const items: SearchItem[] = [];
  for (const ch of CHAPTERS) {
    for (const f of FEATURES[ch.id] ?? []) {
      items.push({ id: `${ch.id}-${f.id}`, chapter: ch.id, chapterTitle: ch.title, numeral: ch.numeral, label: f.label, desc: f.desc, anchor: `f-${f.id}` });
    }
    for (const imp of IMPROVEMENTS[ch.id] ?? []) {
      items.push({ id: `${ch.id}-imp-${imp.label}`, chapter: ch.id, chapterTitle: ch.title, numeral: ch.numeral, label: imp.label, desc: imp.desc, anchor: `imp-${ch.id}` });
    }
  }
  for (const s of SKILLS) {
    items.push({ id: `skill-${s.cmd}`, chapter: 'sidekick', chapterTitle: 'Sidekick', numeral: 'I', label: s.cmd, desc: s.desc, anchor: 'f-shortcuts-for-prompts' });
  }
  return items;
})();

export const TOTAL_UPDATES = SEARCH_INDEX.length - SKILLS.length;

export function feature(chapter: string, id: string): Feature {
  const f = (FEATURES[chapter] ?? []).find((x) => x.id === id);
  if (!f) throw new Error(`missing feature ${chapter}/${id}`);
  return f;
}