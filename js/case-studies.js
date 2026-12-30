/* Case studies shown as the first tab of a project page (see js/project.js).
   Every project follows the same frame: context, role, decisions, outcome.
   role and outcome stay null until the facts are confirmed; a null part is
   not drawn, so nothing unconfirmed can reach the page.
     role / outcome  a list of paragraphs
     decision        title, tension, choice, cost, screens: [file, w, h, caption]
     change          title, before, after, why, screens, more (same shapes)
     more            [button label, tab slug, sub-tab label] */
window.CASE_STUDIES = {
  wikex: {
    lead: 'Redesigning a Gen Z crypto exchange for an older audience, real-world assets and stricter identity checks.',
    context: [
      'Wikex began with an ambition: a crypto exchange made by Vietnamese people that everyone could trust, and that could one day lead the field. The first version was made for Gen Z, while the company focused on building the exchange, entering it in competitions and attracting users.',
      'The new version had a different job. The target audience became older, the business expanded into tokenizing real-world assets (RWA), and identity checks had to be stricter. To earn trust, the interface had to show all three.'
    ],
    role: [
      'I worked on the redesign with another designer. I led identity verification (KYC) and the CMS. We shared the landing page, Spot trading, Profile, Wallet, Deposit and Withdraw, and the design system.'
    ],
    decisions: [
      {
        title: 'Redesign the whole interface, not just the colors',
        tension: 'The green version was drawn for Gen Z and did not look professional enough for the new audience. On an exchange, green also means buy and price up, so the Deposit button, the Buy button, the links and a rising price all looked alike. A new color alone would not have fixed the crowded pages behind it.',
        choice: 'The whole UI changed, from the landing page and login to KYC, trading, profile and wallet. The brand moved to amber, so green and red are left to the market, and the layouts were simplified along the way. The message changed too: the login page went from \u201cTake Wikex to the future generation\u201d to \u201cCreating the digital asset era\u201d.',
        cost: 'Every screen had to be redrawn, and people who knew the green version had to learn a new one. Amber is also light on a white background. It works as a button fill with dark text, but it is weak for small links, which matters more with an older audience.',
        screens: [['old-login', 1000, 640, 'Before: the future generation'], ['sign-in1', 1600, 952, 'After: the digital asset era']],
        more: ['See all sign-in screens', 'web', 'Sign In/Sign Up']
      },
      {
        title: 'Verify in two levels, one thing at a time',
        tension: 'The first version mentioned a second level, but its KYC page offered a person only one flow: choose a document, upload it, scan your face, verified. The new version had to check people more thoroughly, which risks a longer and more tiring form.',
        choice: 'Verification now has two levels, and a table shows what each one unlocks before anyone starts. Primary KYC takes three steps: an ID document, a liveness check, then personal details, employment status and work industry. Advanced KYC adds proof of address with a recent bill or bank statement. Every request then goes to a reviewer in the CMS. To keep the longer flow easy to follow, the site menu is gone, each step sits in one card and a progress bar shows what is left.',
        cost: 'Approval is no longer immediate. Users give more information and then wait for a review, so the last screen tells them how long it should take.',
        screens: [
          ['old-kyc-start', 1440, 747, 'Before: choose who you are, then one flow'], ['kyc-levels', 1600, 830, 'After: two levels, with what each one unlocks'],
          ['old-face', 1440, 857, 'Before: face check inside the full site'], ['kyc-live2', 1600, 952, 'After: liveness check in one card, step two of three'],
          ['kyc-info2', 1600, 1034, 'New in step three: work details, after personal information'], ['kycadv-w3', 1600, 1034, 'New in Advanced KYC: proof of address'],
          ['old-kyc-done', 1440, 931, 'Before: verified as soon as the flow ends'], ['kycadv-2', 1652, 1068, 'After: sent to a reviewer, with a time estimate']
        ],
        more: ['See all KYC screens', 'web', 'KYC']
      },
      {
        title: 'Explain real-world assets before selling the exchange',
        tension: 'RWA made Wikex more than a place to trade coins, but the old landing page never mentioned it. But the idea is abstract, and many visitors may be meeting it for the first time.',
        choice: 'The landing page answers \u201cWhat is a real-world asset?\u201d right after the opening banner, with examples people already know: property, logistics, energy and carbon credits. It then compares traditional and tokenized assets. Trading appears further down, as one of five products.',
        cost: 'Someone who only wants to trade has to scroll past an explanation they may not need.',
        screens: [['rwa-intro', 1652, 770, 'Familiar assets first, technology second'], ['rwa-compare', 1600, 790, 'Traditional assets next to tokenized ones']],
        more: ['See the full landing page', 'web', 'Overview']
      }
    ],
    changes: [
      {
        title: 'Landing page: say what Wikex is first',
        before: 'The banner promoted a startup accelerator, with a sign-up reward of 8200 USDT right below it. News and fundraising projects came next. The products only appeared as the seventh section, one at a time behind five tabs.',
        after: 'The banner says what Wikex is: a transparent platform for trading digital assets. The next sections explain RWA and asset security, and then all five products are visible at once. Seven sections follow the banner, down from eleven.',
        why: 'A new visitor can tell what the company does from the first screens. The page now opens with clarity and safety instead of rewards and campaigns, which suits an older audience better.',
        screens: [
          ['old-land-hero', 1440, 718, 'Before: an accelerator and a sign-up reward'], ['land-hero', 1600, 798, 'After: what the platform is, in one line'],
          ['old-land-products', 1200, 820, 'Before: one product at a time, behind tabs'], ['land-products', 1600, 1093, 'After: five products side by side']
        ],
        more: ['See the full landing page', 'web', 'Overview']
      },
      {
        title: 'Spot: a trading form that explains itself',
        before: 'The Deposit button, the Buy button and a rising price shared one green. Labels sat inside the input fields, next to the numbers. Orders were split across four filters by order type.',
        after: 'Amber marks Wikex, green and red mark the market. Every field has its label and unit above it, and maker and taker fees are listed under the Buy button. Open orders share one table with columns for type, side and TP/SL.',
        why: 'A trader can read what each field needs, see the fee before placing an order, and check open orders without switching filters.',
        screens: [['old-spot', 1920, 1080, 'Before: Spot in the green version'], ['spot1-a2', 1496, 999, 'After: green and red belong to the market']],
        more: ['See all Spot screens', 'web', 'Spot']
      },
      {
        title: 'Profile: the account first, promotions second',
        before: 'Referral, Academy and News filled a side column right next to the balance. On the Security page, two different sections had the same title, and every button in them said \u201cChange\u201d.',
        after: 'The page is one column. The balance takes the full width with its actions, and events sit in a single row below. On the Security page, each section has its own name, and each button says what it does: Change, Disable or Setting.',
        why: 'People open this page to check their account. Nothing competes with the balance now, and the security settings show what is already on.',
        screens: [['old-profile', 1440, 1148, 'Before: promotions beside the balance'], ['profile1-a1', 1600, 1354, 'After: one column, account first']],
        more: ['See all Profile screens', 'web', 'Profile']
      },
      {
        title: 'Wallet: one clear next step',
        before: 'Deposit, Withdraw, Transfer and More were four identical grey buttons. The asset list showed amount and price, and its only action was \u201cCash In\u201d.',
        after: 'Deposit is the one highlighted action. The asset list adds today\u2019s profit or loss and a search field, and each row leads to \u201cTrade\u201d.',
        why: 'The main action stands out, and the list answers a question the old one could not: how is each coin doing today?',
        screens: [['old-wallet', 1440, 1039, 'Before: four equal buttons'], ['wallet1-a1', 1600, 1354, 'After: Deposit stands out']],
        more: ['See all Wallet screens', 'web', 'Wallet']
      },
      {
        title: 'Deposit and Withdraw: the warning where the mistake happens',
        before: 'The form already had three steps, but a second three-step guide sat above it. A long notice, a FAQ and a Buy Crypto promotion ran down the side, while the network warning was only in the network popup.',
        after: 'Only the form and a short FAQ remain, with Deposit and Withdraw together in the side menu. The network warning appears right under the chosen network, and the first and last characters of the address are highlighted.',
        why: 'A wrong network or address can mean losing the money. The page now draws attention to both, right where they are filled in.',
        screens: [['old-withdraw', 1440, 1400, 'Before: a guide above the form'], ['dep2-a3', 1600, 1138, 'After: only the form and a short FAQ']],
        more: ['See all Deposit and Withdraw screens', 'web', 'Deposit / Withdraw']
      }
    ],
    outcome: [
      'The redesign launched. The company has since expanded further and replaced the website, so the version shown here is no longer online.'
    ]
  }
};
