import {
  BadgeCheck,
  Building2,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  Hospital,
  Leaf,
  MapPin,
  SearchCheck,
  SlidersHorizontal,
  Stethoscope,
  Store,
  Users,
  Droplets,
  BriefcaseBusiness,
} from "lucide-react";
import vancouver from "@/assets/images/area-vancouver.jpg";
import squamish from "@/assets/images/area-squamish.jpg";
import whistler from "@/assets/images/area-whistler.jpg";
import seaToSky from "@/assets/images/area-sea-to-sky.jpg";
import offices from "@/assets/images/industry-offices.jpg";
import buildings from "@/assets/images/industry-buildings.jpg";
import hospitals from "@/assets/images/industry-hospitals.jpg";
import clinics from "@/assets/images/industry-clinics.jpg";
import schools from "@/assets/images/industry-schools.jpg";
import retail from "@/assets/images/industry-retail.jpg";
import washrooms from "@/assets/images/industry-washrooms.jpg";

export const trustHighlights = [
  { icon: CalendarDays, label: "20+ Years of Professional Cleaning Experience" },
  { icon: MapPin, label: "Locally Owned & Operated" },
  { icon: Leaf, label: "Environmentally Responsible Cleaning" },
  { icon: Users, label: "Dedicated and Diverse Team" },
];

export const about = {
  heading: ["Locally Rooted.", "Powered by Diversity.", "Driven by Excellence."],
  paragraphs: [
    "At Diversity Janitorial Services, we are proud to be a locally owned and operated business with over 20 years of professional cleaning experience.",
    "Our strength comes from our diverse, dedicated and skilled team, united by a shared passion for excellence, quality and attention to detail.",
    "We understand the needs of our local community and believe in building lasting relationships through trust, reliability and exceptional service.",
  ],
  statement: "We don’t just clean — we take pride in every clean, every space and every detail.",
  commitment:
    "At Diversity Janitorial Services, we believe cleanliness goes beyond appearance. We are committed to delivering exceptional quality, promoting sustainability and creating safe, healthy and inclusive environments for everyone.",
};

export const whyChooseUs = [
  { icon: CalendarDays, title: "Over 20 years of professional cleaning experience" },
  { icon: BadgeCheck, title: "Reliable and dedicated cleaning professionals" },
  { icon: SlidersHorizontal, title: "Customized cleaning solutions" },
  { icon: SearchCheck, title: "Exceptional attention to detail" },
  { icon: Leaf, title: "Environmentally responsible cleaning practices" },
  { icon: HeartHandshake, title: "Commitment to customer satisfaction" },
  { icon: MapPin, title: "Locally owned and operated" },
];

export const industries = [
  { icon: BriefcaseBusiness, name: "Corporate offices", image: offices, alt: "Modern corporate office corridor with a clean open floor" },
  { icon: Building2, name: "Commercial buildings", image: buildings, alt: "Glass commercial towers seen from street level" },
  { icon: Hospital, name: "Hospitals", image: hospitals, alt: "Entrance of a brick and glass hospital building" },
  { icon: Stethoscope, name: "Healthcare clinics", image: clinics, alt: "Bright healthcare clinic reception desk" },
  { icon: GraduationCap, name: "Schools and educational facilities", image: schools, alt: "Tidy classroom with rows of desks" },
  { icon: Store, name: "Retail stores", image: retail, alt: "Clothing store interior with neatly arranged displays" },
  { icon: Droplets, name: "Public facilities and washrooms", image: washrooms, alt: "Clean public washroom with a long row of sinks and mirrors" },
];

export const serviceAreas = [
  { name: "Vancouver", label: "Vancouver, BC", image: vancouver, alt: "Downtown Vancouver skyline and marina with the North Shore mountains behind" },
  { name: "Squamish", label: "Squamish, BC", image: squamish, alt: "The Stawamus Chief granite cliffs above the forest in Squamish" },
  { name: "Whistler", label: "Whistler, BC", image: whistler, alt: "Pedestrian street in Whistler Village below the mountain" },
  { name: "Sea-to-Sky Corridor", label: "Sea-to-Sky Corridor, BC", image: seaToSky, alt: "Turquoise mountain lake surrounded by forest and snowy peaks" },
];

export const values = [
  {
    icon: ClipboardCheck,
    title: "Quality and reliability",
    text: "We show up as agreed, follow the plan set for your space and take care over the details people notice.",
  },
  {
    icon: Users,
    title: "Diversity and inclusion",
    text: "Our team brings together people with different backgrounds and strengths, and we treat every colleague and client with respect.",
  },
  {
    icon: Leaf,
    title: "Commitment to sustainability",
    text: "We promote environmentally responsible cleaning practices that respect the places where we live and work.",
  },
  {
    icon: HeartHandshake,
    title: "Lasting relationships",
    text: "We build trust with local businesses through honest communication, reliability and exceptional service.",
  },
];
