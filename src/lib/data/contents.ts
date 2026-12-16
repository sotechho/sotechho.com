import {
  CodeXml,
  Globe,
  GraduationCap,
  Handshake,
  Lightbulb,
  LockKeyholeOpen,
  Network,
  UsersRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type FeatureItem = {
  icon: LucideIcon;
  label: string;
  desc: string;
};

export type AboutValue = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export type JoinStep = {
  n: string;
  title: string;
  desc: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export const NAV_ITEMS = [
  { label: 'About', href: '/about' },
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'Learn', href: '/learning-resources' },
  { label: 'Join Us', href: '/join-us' },
  { label: 'Community', href: '/community' },
] as const;

export const STATS: readonly StatItem[] = [
  { value: '100%', label: 'Open Source' },
  { value: '∞', label: 'Contributors welcome' },
  { value: '0', label: 'Barriers to entry' },
];

export const ABOUT_VALUES: readonly AboutValue[] = [
  {
    icon: LockKeyholeOpen,
    title: 'Open Source First',
    desc: 'Everything we build is public and permissively licensed.',
  },
  {
    icon: Handshake,
    title: 'No Gatekeeping',
    desc: 'All skill levels are equally valued and welcomed.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    desc: 'Somalis in every timezone, contributing every day.',
  },
  {
    icon: Lightbulb,
    title: 'Purpose Driven',
    desc: 'We build things that matter to our community.',
  },
];

export const WHAT: readonly FeatureItem[] = [
  {
    icon: CodeXml,
    label: 'Open Source Projects',
    desc: 'We build tools that solve real problems — in the open, for everyone.',
  },
  {
    icon: UsersRound,
    label: 'Collaborative Culture',
    desc: 'No gatekeeping. Every skill level is welcome and every voice matters.',
  },
  {
    icon: GraduationCap,
    label: 'Mentorship & Learning',
    desc: 'Experienced members help newcomers grow through code reviews and pair sessions.',
  },
  {
    icon: Network,
    label: 'Global Somali Network',
    desc: 'Connecting technologists from Mogadishu to Minneapolis through shared purpose.',
  },
];

export const STEPS: readonly JoinStep[] = [
  {
    n: '1',
    title: 'Explore our repos',
    desc: 'Browse our GitHub organization and find a project that interests you.',
  },
  {
    n: '2',
    title: 'Introduce yourself',
    desc: "Join our community, say hello, and tell us what you'd like to work on.",
  },
  {
    n: '3',
    title: 'Start contributing',
    desc: 'Open issues, submit PRs, write docs. Every contribution is valued.',
  },
];
