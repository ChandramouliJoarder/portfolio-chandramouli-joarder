export const portfolioData = {
  hero: {
    name: 'Chandramouli Joarder',
    headline: 'Full-stack developer with an electrical engineering background',
    summary:
      'I build web platforms (React, Node.js, databases) and have worked on computer vision and EV systems.',
    actions: [
      { label: 'View projects', href: '#ev-charge-hub', primary: true },
      { label: 'GitHub', href: 'https://github.com/ChandramouliJoarder', external: true },
      { label: 'Email', href: 'mailto:joarderchandramouli@gmail.com', external: false },
    ],
  },

  featuredProject: {
    id: 'ev-charge-hub',
    tag: 'FEATURED SYSTEM // MERN + SOCKET.IO',
    title: 'EV Charge Hub',
    subtitle:
      'MERN platform for EV station discovery, charging slot booking, payments (Razorpay test mode), and trip planning.',
    liveUrl: 'https://ev-charge-hub-mu.vercel.app/',
    repoUrl: 'https://github.com/ChandramouliJoarder/ev-charge-hub',
    highlights: [
      {
        label: 'REAL-TIME SLOTS',
        text: 'Real-time slot availability with Socket.io station rooms (`station_<id>`) broadcasting `slotStatusChanged` events.',
      },
      {
        label: 'GEOSPATIAL & AGGREGATION',
        text: 'MongoDB 2dsphere geospatial indexing for station search and aggregation pipelines for station analytics.',
      },
      {
        label: 'AUTH, PAYMENTS & CRON',
        text: 'JWT authentication with role-based access (`user`, `owner`, `admin`), Razorpay test-mode payment verification, and `node-cron` background reminder jobs.',
      },
    ],
    architecture: {
      title: 'System Architecture',
      nodes: [
        { name: 'React Client', detail: 'Vite SPA + Socket.io client' },
        { name: 'Express API', detail: 'REST routes + JWT RBAC' },
        { name: 'Socket.io', detail: 'Station & user rooms' },
        { name: 'MongoDB', detail: '2dsphere + aggregations' },
        { name: 'Razorpay', detail: 'Test-mode orders & HMAC' },
        { name: 'node-cron', detail: '30-min reminder jobs' },
      ],
    },
    engineeringDecisions: [
      {
        title: 'Preventing double booking',
        detail:
          'Slot reservation uses an atomic `Slot.findOneAndUpdate({ _id: slotId, status: "available" }, { $set: { status: "reserved" } })` query in MongoDB. If another user reserves the slot first, the API returns 409 Conflict before any booking record is created.',
      },
      {
        title: 'Payment signature verification',
        detail:
          'Payments run in Razorpay test mode. On `/api/payments/verify`, the server computes an HMAC-SHA256 digest of `razorpay_order_id + "|" + razorpay_payment_id` with `RAZORPAY_KEY_SECRET` and confirms it matches `razorpay_signature` before marking the booking confirmed.',
      },
      {
        title: 'Scheduled reminder reliability',
        detail:
          'A `node-cron` job runs every 30 minutes to query confirmed bookings starting within the next hour where `reminderSent` is false. It sends email reminders and flips `reminderSent` to true so users are not notified twice.',
      },
    ],
  },

  research: {
    id: 'research',
    tag: 'COMPUTER VISION RESEARCH',
    role: 'Research Intern',
    organization: 'Indian Statistical Institute, Kolkata',
    period: 'May 2025 – July 2025',
    summary:
      'Built a cricket ball detection pipeline in Python, OpenCV, and NumPy using frame differencing, background subtraction, Otsu thresholding, blob detection, connected components, and circularity and solidity filtering.',
    publication: {
      title: 'Where is the (Cricket) Ball?',
      venue: 'Published in IEEE Xplore (CINS 2025)',
      note: 'Co-authored',
      url: null, // Add paper URL here when available
    },
    pipeline: [
      'Video frames',
      'Background subtraction',
      'Otsu thresholding',
      'Blob filtering',
      'Ball candidate',
    ],
  },

  hardware: {
    id: 'hardware',
    tag: 'HARDWARE & EV BACKGROUND',
    institution: 'Electrical Engineering at NSUT',
    summary:
      'BLDC motor drive simulation in Simulink/Simscape and battery charging methodology research for an EV scooter application.',
  },

  skills: [
    { category: 'Languages', items: ['C++', 'Python', 'JavaScript'] },
    { category: 'Web', items: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'HTML', 'CSS'] },
    { category: 'Databases', items: ['MongoDB', 'MySQL'] },
    { category: 'Libraries', items: ['OpenCV', 'NumPy'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'Vercel', 'Render'] },
    { category: 'CS', items: ['Data structures and algorithms', 'OOP', 'DBMS'] },
  ],

  education: {
    degree: 'B.Tech, Electrical Engineering',
    institution: 'Netaji Subhas University of Technology',
    period: '2023 – 2027',
  },

  contact: {
    email: 'joarderchandramouli@gmail.com',
    links: [
      { label: 'GitHub', href: 'https://github.com/ChandramouliJoarder' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chandramouli-joarder-022bba313/' },
      { label: 'LeetCode', href: 'https://leetcode.com/u/ChandramouliJ/' },
    ],
  },
};
