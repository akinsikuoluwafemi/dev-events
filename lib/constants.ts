// Create a new file lib/constants.ts in the root lib folder. This file should export an array named events containing real upcoming or popular developer conferences, hackathons, or tech meetups. Use image paths from public/images for the image field. Make sure the data looks realistic and can be directly imported and used in the EventCard component.


export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "Google I/O 2026",
    image: "/images/event1.png",
    slug: "google-io-2026",
    location: "Mountain View, CA, USA",
    date: "May 13-14, 2026",
    time: "9:00 AM PDT",
  },
  {
    title: "WWDC 2026",
    image: "/images/event2.png",
    slug: "wwdc-2026",
    location: "Cupertino, CA, USA",
    date: "June 8-12, 2026",
    time: "10:00 AM PDT",
  },
  {
    title: "React Summit 2026",
    image: "/images/event3.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "June 19, 2026",
    time: "9:30 AM CEST",
  },
  {
    title: "DEF CON 34",
    image: "/images/event4.png",
    slug: "def-con-34",
    location: "Las Vegas, NV, USA",
    date: "August 6-9, 2026",
    time: "8:00 AM PDT",
  },
  {
    title: "HackMIT 2026",
    image: "/images/event5.png",
    slug: "hackmit-2026",
    location: "Cambridge, MA, USA",
    date: "September 19-20, 2026",
    time: "9:00 AM EDT",
  },
  {
    title: "AWS re:Invent 2026",
    image: "/images/event6.png",
    slug: "aws-reinvent-2026",
    location: "Las Vegas, NV, USA",
    date: "November 30 - December 4, 2026",
    time: "8:30 AM PST",
  },
];
