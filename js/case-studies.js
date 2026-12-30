/* Case studies shown as the first tab of a project page (see js/project.js).
   Every project follows the same frame: context, role, decisions, outcome.
   role and outcome stay null until the facts are confirmed; a null part is
   not drawn, so nothing unconfirmed can reach the page.
     role / outcome  a list of paragraphs
     decision        title, tension, choice, cost, screens: [file, w, h, caption]
     more            [button label, tab slug, sub-tab label] */
window.CASE_STUDIES = {
  wikex: {
    lead: 'One exchange, three trading surfaces: fitting the same market into a desktop, a mobile browser and an app.',
    context: [
      'Wikex is a centralized crypto exchange built in Vietnam. The design covers the website, its mobile version, a mobile app, a design system and the CMS used by the operations team.',
      'An exchange has to serve two kinds of moments. Trading is fast and dense: price, depth and order form all matter at once. Moving money and verifying identity are slow and careful: one wrong choice can cost the user their funds or their access.'
    ],
    role: null,
    decisions: [
      {
        title: 'Trade on a phone without shrinking the desktop',
        tension: 'On desktop, the pair list, chart, order book, order form and open orders share one screen. A phone cannot hold all of that and stay readable.',
        choice: 'The mobile site puts reading first. Chart, order book, trades and coin info become tabs, and Buy and Sell stay fixed at the bottom and open the order form as a sheet. The app takes the opposite route: the order form sits next to a live order book, so an order can be priced and placed in one view.',
        cost: 'On the mobile site, the sheet covers the order book while the user types a price. In the app, the order book stays in view, but the screen is much denser and the text is smaller.',
        screens: [['spot1-a2', 1496, 999, 'Desktop: everything in view'], ['spot2-a2', 750, 1624, 'Mobile web: read first'], ['spot3-a2', 750, 1624, 'Mobile web: order sheet'], ['app-trade', 772, 2021, 'App: form beside order book']],
        more: ['See all Spot screens', 'web', 'Spot']
      },
      {
        title: 'Hide the deposit address until the network is chosen',
        tension: 'The same coin can move on several networks, and sending it on the wrong one can lose the funds. The address is what users came for, but it is only safe to use once the network is right.',
        choice: 'Coin, network and address are three steps on one page, and each step opens only after the one before it. The address and QR code appear last, together with the minimum deposit. Recent deposits sit below with their confirmation status.',
        cost: 'People who deposit often go through the same choices every time before they can copy an address. The flow gives up some speed for safety.',
        screens: [['dep1-a1', 1600, 1138, 'Step 1: the address is still locked'], ['dep1-a3', 1600, 1138, 'Step 3: address, QR code and status']],
        more: ['See Deposit and Withdraw', 'web', 'Deposit / Withdraw']
      },
      {
        title: 'Let desktop users finish KYC on their phone',
        tension: 'A liveness check needs a working camera and good light. Someone who starts on a desktop may have neither.',
        choice: 'Verification is split into short steps with a progress bar. At the liveness step, the user can continue on the current device or scan a QR code to switch to a phone. If the check fails, the screen lists what to fix, such as light, glasses or a mask, next to a Try Again button.',
        cost: 'Short steps mean more screens than one long form, and switching devices adds a handoff in the middle of the flow.',
        screens: [['kyc-live1', 1600, 952, 'Stay on this device or switch to a phone'], ['kyc-live4', 1600, 952, 'A failed check explains how to fix it']],
        more: ['See all KYC screens', 'web', 'KYC']
      }
    ],
    outcome: null
  },

  vpay: {
    lead: 'Sending money home from Korea: making a transfer feel certain before, during and after it leaves.',
    context: [
      'VPay is a remittance app for sending money overseas, shown here with the Korea to Vietnam route. The design covers the mobile app, a design system and the CMS used by the operations team.',
      'The person sending wants three answers: how much will arrive, when, and what happens if something goes wrong. Behind the app, each transfer also passes through identity checks, exchange rates, limits and partner banks.'
    ],
    role: null,
    decisions: [
      {
        title: 'Show the rate before asking for an account',
        tension: 'Overseas transfers require identity verification, so sign-up is unavoidable. But people compare rates before they commit to a service.',
        choice: 'The first screen opens with a converter: the rate, the amount sent and the amount received, with sign-in placed right below it. Verification comes later, from the profile, with a clear Not Verified Yet status.',
        cost: 'Someone can see a rate, get ready to send, and only then learn that they need to verify their identity first.',
        screens: [['send-1', 750, 1624, 'Rate first, sign-in second'], ['profile-a5-1', 750, 1624, 'Verification status'], ['profile-a5-3', 750, 1624, 'Choosing an ID document']],
        more: ['See Profile and Verification', 'mobile', 'Profile']
      },
      {
        title: 'Slow down the last step on purpose',
        tension: 'A transfer should be quick, yet a wrong account number or amount is hard to undo once the money has left.',
        choice: 'The amount, delivery method and payment method each get their own step. The final screen brings everything together with an Edit link on each block, and the transfer is sent with a slide instead of a tap.',
        cost: 'First-time transfers take more steps. The Send Again shortcut on the home screen gives that time back to people who send to the same recipient.',
        screens: [['send-4', 750, 1624, 'Fee and arrival time per method'], ['send-5', 750, 1624, 'Payment method'], ['send-6', 750, 1624, 'Review, edit, slide to send']],
        more: ['See the Send flow', 'mobile', 'Send']
      },
      {
        title: 'One transfer, two levels of detail',
        tension: 'When a transfer gets stuck, the customer needs reassurance and the operations team needs the cause. The same status screen cannot do both.',
        choice: 'Customers see three stages: sent, processing, delivered. The CMS shows six, from compliance to settlement, with retry and refund actions and a log of who did what.',
        cost: 'The customer view does not say why a transfer is delayed, so that question goes to support instead.',
        screens: [['history-3', 750, 1624, 'Customer: three stages'], ['cms-a5', 1600, 1410, 'Operations: six stages, actions and audit log']],
        more: ['See all CMS screens', 'cms']
      }
    ],
    outcome: null
  }
};
