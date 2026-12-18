/* ============================================================
   Cyber Infinity — Testimonials / রিভিউ আপডেট করার ফাইল
   ============================================================

   ★ নতুন রিভিউ যোগ করতে / To add a review:
     নিচের REVIEWS তালিকার একটা ব্লক { ... } copy করে
     নাম, কাজের শিরোনাম আর রিভিউয়ের লেখা বদলে দিন।
     Copy one { ... } block in REVIEWS and change the text.
     text: "" খালি রাখলে শুধু তারা (stars) দেখাবে।

   ★ ক্লায়েন্টের ভিডিও যোগ করতে / To add a client video:
     নিচের VIDEOS তালিকায় একটা ব্লক copy করে বসান।
     Copy one block in VIDEOS. তিনভাবে ভিডিও দেওয়া যায়:
     1) YouTube:  type:"youtube",  id:"ভিডিওর ID"
        (youtube.com/watch?v=XXXX — ওই XXXX অংশটাই ID)
     2) Facebook: type:"facebook", url:"ভিডিওর পুরো লিংক"
     3) নিজের ফাইল: type:"mp4", src:"assets/video1.mp4"
        (ভিডিও ফাইলটা assets ফোল্ডারে রেখে নাম বসান)
     VIDEOS খালি থাকলে "ভিডিও শীঘ্রই আসছে" দেখাবে।
   ============================================================ */

const UPWORK_PROFILE = "https://www.upwork.com/freelancers/~0176d6fb5eb6536095";

/* Upwork-এর আসল রিভিউ (5.0 ★ · 4 reviews · 100% Job Success · Top Rated) */
const REVIEWS = [
  {
    name: "Adnan Y.",
    job: "Instagram Account Access Issue Resolution",
    date: "Nov 17, 2026",
    stars: 5,
    text: "I am an agency owner working with multiple contractual employees, and I would like to commend Atik for his sheer professionalism and prompt response throughout this project. He was a great help in recovering one of my client's Instagram accounts and worked on it with complete dedication. Although the estimated timeline was 3-4 weeks, the account was successfully recovered in just 10 days. Thank you for the prompt support. I would love to work with you on future projects and collaborate again."
  },
  {
    name: "Vance H.",
    job: "I'm Looking for Someone to Help Reinstate my Suspended Facebook Account",
    date: "Jul 11, 2026",
    stars: 5,
    text: "Atikul was able to submit a request to Meta in regards to my disabled account. Unfortunately, they were not able to reinstate my account, but at least Atikul was able to contact Meta for me and I was able to receive a response from Meta within 24hrs."
  },
  {
    name: "Upwork Client",
    job: "Meta / Facebook Account Recovery Expert (Urgent – Business Manager & Ad Account Access)",
    date: "",
    stars: 5,
    /* মাঝখানের অংশ সংক্ষেপে বাদ দেওয়া হয়েছে — "…" দিয়ে বোঝানো */
    text: "I hired Atikul to help with recovering my disabled Facebook profile, which was very important for my business. He was responsive, professional, and clearly explained each step of the process. He shared updates regularly and showed me the actions he was taking, including the case submission and follow-ups with Meta. … Thank you for your support and communication throughout the case."
  },
  {
    name: "Upwork Client",
    job: "Meta Business Suite Expert Needed to Fix Facebook/Instagram Connection Issue",
    date: "",
    stars: 5,
    text: ""   /* লেখা publicly পাওয়া যায়নি — শুধু 5-star রিভিউ */
  }
];

/* ক্লায়েন্ট ভিডিও — ভিডিও পেলে এখানে যোগ করুন (উপরে নির্দেশনা দেখুন)
   উদাহরণ / Example:
   { type:"youtube", id:"dQw4w9WgXcQ", title:"Client review — Page recovery", name:"Client name" },
*/
const VIDEOS = [
  // { type:"youtube", id:"VIDEO_ID", title:"", name:"" },
];
