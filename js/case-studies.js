/* Case studies shown as the first tab of a project page (see js/project.js).
   Every project follows the same frame: context, role, decisions, outcome.
   role and outcome stay null until the facts are confirmed; a null part is
   not drawn, so nothing unconfirmed can reach the page.
     role / outcome  a list of paragraphs
     decision        title, tension, choice, cost, screens: [file, w, h, caption]
     more            [button label, tab slug, sub-tab label] */
window.CASE_STUDIES = {
  wikex: {
    lead: 'Redesigning a Gen Z crypto exchange for an older audience, real-world assets and stricter identity checks.',
    context: [
      'Wikex is a crypto exchange built in Vietnam. The first version was made for Gen Z. The company was focused on getting the exchange built, entering it in competitions and attracting users.',
      'The new version had a different job. The target audience became older, the business expanded into tokenizing real-world assets (RWA), and identity checks had to be stricter. The interface had to show all three.'
    ],
    role: [
      'I worked on the redesign with another designer. I led identity verification (KYC) and the CMS, and we shared Spot trading and the design system.'
    ],
    decisions: [
      {
        title: 'Ask for more proof, one thing at a time',
        tension: 'The first version confirmed an account right after the ID upload and face scan. The new version had to check more, which risks a longer and more tiring form.',
        choice: 'Verification left the main site layout. The menu is gone, each step sits alone in one card, and a progress bar shows what is left. After the ID and liveness check, users confirm their personal details and address, then see that the request is under review and how long it should take. On the other side, the CMS gives reviewers the submitted details, the ID images and the approve or reject choice on one page.',
        cost: 'Approval is no longer immediate. Users give more information and then wait for a review.',
        screens: [['old-kyc', 1440, 857, 'Before: verification inside the full site'], ['kyc-doc1', 1600, 952, 'After: one card and a progress bar'], ['kycadv-2', 1652, 1068, 'New: under review, with a time estimate'], ['kyc-review', 1398, 1190, 'CMS: everything a reviewer needs on one page']],
        more: ['See all KYC screens', 'web', 'KYC']
      },
      {
        title: 'Give the brand a color the market does not use',
        tension: 'The green version was drawn for Gen Z and did not look professional enough for the new audience. On an exchange, green also means buy and price up, so the Deposit button, the Buy button, the links and a rising price all looked alike.',
        choice: 'The brand moved to amber. On the new trading screen, amber marks Wikex and actions such as Deposit, while green and red are left to the market. The message changed with it: the login page went from \u201cTake Wikex to the future generation\u201d to \u201cCreating the digital asset era\u201d.',
        cost: 'Amber is light on a white background. It works as a button fill with dark text, but it is weak for small links, which matters more with an older audience.',
        screens: [['old-spot', 1440, 905, 'Before: brand and market share one green'], ['spot1-a2', 1496, 999, 'After: green and red belong to the market'], ['old-login', 1000, 640, 'Before: the future generation'], ['sign-in1', 1600, 952, 'After: the digital asset era']],
        more: ['See all Spot screens', 'web', 'Spot']
      },
      {
        title: 'Explain real-world assets before selling the exchange',
        tension: 'RWA made Wikex more than a place to trade coins, and the landing page had to make that clear. But the idea is abstract, and many visitors may be meeting it for the first time.',
        choice: 'The landing page answers \u201cWhat is a real-world asset?\u201d right after the opening banner, with examples people already know: property, logistics, energy and carbon credits. It then compares traditional and tokenized assets. Trading appears further down, as one of five products.',
        cost: 'Someone who only wants to trade has to scroll past an explanation they may not need.',
        screens: [['rwa-intro', 1652, 770, 'Familiar assets first, technology second'], ['rwa-products', 1460, 1393, 'Trading is one of five products']],
        more: ['See the full landing page', 'web', 'Overview']
      }
    ],
    outcome: [
      'The redesign launched. The company has since expanded further and replaced the website, so the version shown here is no longer online.'
    ]
  }
};
