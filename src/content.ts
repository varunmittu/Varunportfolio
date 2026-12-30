import type { BrandName } from './components/BrandIcon';

export const person = {
  name: 'Sai Varun Pendkar',
  email: 'pendkarsaivarun@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sai-varun-pendkar-308186281',
};

/* ---------- Hero: jobs a visitor can run ---------- */

export interface Stop {
  label: string;
  note: string;
}

export interface Job {
  id: string;
  name: string;
  /** Four stops on the main line. The case is judged at the third. */
  main: [Stop, Stop, Stop, Stop];
  /** Where a case goes when the automation should not decide alone. */
  siding: Stop;
  problem: string;
}

export const jobs: Job[] = [
  {
    id: 'order',
    name: 'Handle an order',
    main: [
      { label: 'Order is placed', note: 'The shop receives an order and holds the stock.' },
      { label: 'Payment is requested', note: 'The payment gateway takes the customer through payment.' },
      { label: 'Payment is confirmed', note: 'The gateway reports back and the amount is compared with the order.' },
      { label: 'Order is on its way', note: 'The courier is booked and the customer gets a tracking link.' },
    ],
    siding: { label: 'Customer can retry', note: 'The payment failed, so the stock stays held and the customer gets a fresh payment link.' },
    problem: 'Payment fails',
  },
  {
    id: 'lead',
    name: 'Follow up a lead',
    main: [
      { label: 'Message arrives', note: 'Someone writes in from an ad, a form or a social account.' },
      { label: 'Contact is saved', note: 'The CRM gets a contact with the source and the full message.' },
      { label: 'Request is understood', note: 'The agent works out what the person wants and how urgent it is.' },
      { label: 'Reply is sent', note: 'The person gets a useful answer and a follow-up is scheduled.' },
    ],
    siding: { label: 'Handed to your team', note: 'The question needs judgement, so a teammate gets it with a summary and a draft reply.' },
    problem: 'Unusual question',
  },
  {
    id: 'books',
    name: 'Balance the books',
    main: [
      { label: 'Sales are collected', note: 'The day’s sales are gathered from every channel the brand sells on.' },
      { label: 'Payouts are matched', note: 'Each payout is matched with the orders it covers.' },
      { label: 'Totals are compared', note: 'Fees and refunds are taken into account and the totals are compared.' },
      { label: 'Books are updated', note: 'The transactions and balance sheet are up to date without any typing.' },
    ],
    siding: { label: 'Difference is reported', note: 'The amounts do not agree, so the exact orders are listed for a person to check.' },
    problem: 'Amounts differ',
  },
  {
    id: 'account',
    name: 'Spot a fake account',
    main: [
      { label: 'Account is loaded', note: 'The public profile and recent posts are collected.' },
      { label: 'Signals are read', note: 'Age, posting rhythm, followers and repeated text are measured.' },
      { label: 'Score is worked out', note: 'The signals are combined into one score with the reasons attached.' },
      { label: 'Account is flagged', note: 'The account is marked as likely fake, with the evidence listed.' },
    ],
    siding: { label: 'Marked as unsure', note: 'The signals disagree, so the account is queued for a person instead of being accused.' },
    problem: 'Mixed signals',
  },
];

/* ---------- Work ---------- */

export interface Step {
  title: string;
  text: string;
  points: string[];
}

export const rounds = ['A hospital needs a doctor', 'A doctor nearby accepts', 'The shift is covered'];

export const fluno: Step[] = [
  {
    title: 'Digital marketing',
    text: 'Campaigns, audiences and results sit in one flow, so the next action comes from the numbers and not from someone remembering to check them.',
    points: ['Campaign scheduling', 'Lead capture', 'Regular performance reports'],
  },
  {
    title: 'Social media accounts',
    text: 'Posts are planned once and published across accounts. Comments and messages come back to one queue for a reply.',
    points: ['Content calendar', 'Publishing across accounts', 'One inbox for replies'],
  },
  {
    title: 'Orders and payments',
    text: 'An order moves from cart to paid without manual checking. Failed payments are caught and the customer can try again.',
    points: ['Payment gateway integration', 'Order confirmation', 'Failed payment recovery'],
  },
  {
    title: 'Delivery and returns',
    text: 'Paid orders go to the courier, tracking goes to the customer, and returned items are received back into stock.',
    points: ['Courier booking', 'Tracking updates', 'Returns and receiving'],
  },
  {
    title: 'Store management',
    text: 'Products, stock and customers are managed together. When something sells out, shoppers can ask to hear when it is back.',
    points: ['Stock levels', 'Back-in-stock requests', 'Customer records'],
  },
  {
    title: 'Balance sheet and transactions',
    text: 'Web agents collect sales from Blinkit and other channels, match them with the money received, and keep the balance sheet current.',
    points: ['Sales from Blinkit', 'Transaction matching', 'Balance sheet updates'],
  },
];

export interface Signal {
  id: string;
  label: string;
  weight: number;
}

export const signals: Signal[] = [
  { id: 'age', label: 'Account was created very recently', weight: 15 },
  { id: 'rhythm', label: 'Posts at machine-regular intervals', weight: 30 },
  { id: 'profile', label: 'Default photo and empty bio', weight: 15 },
  { id: 'ratio', label: 'Follows thousands, followed by almost no one', weight: 20 },
  { id: 'copy', label: 'Repeats the same text as other accounts', weight: 35 },
];

export const otherWork = [
  {
    name: 'StratIQ',
    text: 'Describe a business problem and get a strategy back: SWOT, competitors, marketing plan and costs.',
    kind: 'AI web app',
    href: 'https://stratiq-blush.vercel.app',
  },
  {
    name: 'Solace',
    text: 'A mental wellbeing companion that keeps everything the user writes on their own device.',
    kind: 'AI web app',
    href: 'https://mindmate-trail.vercel.app',
  },
  {
    name: 'MyMonk',
    text: 'A health tech brand where people follow their wellbeing day by day. A stress level indicator shows how they are doing, and guided support helps them ease stress and anxiety.',
    kind: 'Health tech',
  },
  {
    name: 'Creativals',
    text: 'I worked with this growth agency as a digital marketing expert.',
    kind: 'Digital marketing',
    href: 'https://creativals.com',
  },
  {
    name: 'Rentera',
    text: 'A renting marketplace with sign-in, listings and payments, using React, Node.js and MongoDB.',
    kind: 'Full-stack',
  },
];

/* ---------- Services ---------- */

export const services = [
  {
    name: 'Automation and AI agents',
    text: 'Workflows that read, decide and act across the tools you already use, with a person in the loop where it matters.',
    tools: 'n8n, Zoho, AI models, webhooks, custom Python and Node.js',
  },
  {
    name: 'Back end',
    text: 'APIs, databases, sign-in, payments and background jobs that keep working when traffic or partners misbehave.',
    tools: 'Node.js, Express, Python, Java, PostgreSQL, MySQL, MongoDB',
  },
  {
    name: 'Front end',
    text: 'Fast, clear interfaces for customers and for the team that runs the business behind them.',
    tools: 'React, Next.js, TypeScript, Three.js',
  },
  {
    name: 'iOS and Android apps',
    text: 'Apps taken all the way to the App Store and Google Play, including review, releases and notifications.',
    tools: 'App Store, Google Play, push notifications',
  },
  {
    name: 'Servers and DevOps',
    text: 'Hosting, deployments and monitoring set up so that a release is routine and a failure is noticed.',
    tools: 'AWS, Docker, Kubernetes, Jenkins, Linux, Vercel',
  },
  {
    name: 'Digital marketing',
    text: 'Campaigns, social accounts and search, connected to the CRM so you can see which work brings customers.',
    tools: 'Ads, social publishing, SEO, email, reporting',
  },
  {
    name: 'Technical support',
    text: 'Someone who knows the system answering when it breaks, and fixing the cause as well as the ticket.',
    tools: 'Zoho, ticket routing, incident fixes, documentation',
  },
];

export const method = [
  { title: 'Walk through the job', text: 'You show me how it is done today. I write down each step, who touches it and where it goes wrong.' },
  { title: 'Automate one stretch', text: 'I build the part that costs you the most time first, so you see it working before you commit to the rest.' },
  { title: 'Run both side by side', text: 'The automation runs next to your current process. We compare results and settle which cases a person should decide.' },
  { title: 'Hand it over', text: 'You get the accounts, the documentation and alerts for when something needs attention. I stay available for support.' },
];

export const education = [
  { place: 'NMIMS', study: 'Narsee Monjee Institute of Management Studies' },
  { place: 'PRIST University', study: 'Bachelor of Technology, Electronics and Communication' },
  { place: 'Sri Chaitanya Junior College', study: 'Intermediate' },
];

export const certificates: { name: string; issuer: string; icon: BrandName }[] = [
  { name: 'Artificial Intelligence and Machine Learning', issuer: 'IBM', icon: 'ibm' },
  { name: 'Artificial Intelligence Fundamentals', issuer: 'IBM', icon: 'ibm' },
  { name: 'Generative AI', issuer: 'AWS', icon: 'aws' },
  { name: 'MongoDB for Developers', issuer: 'GeeksforGeeks', icon: 'geeksforgeeks' },
  { name: 'Java', issuer: 'HackerRank', icon: 'hackerrank' },
  { name: 'Python Programming', issuer: '', icon: 'python' },
];
