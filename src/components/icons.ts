import {
  AudioWaveform,
  Bot,
  BrainCircuit,
  Check,
  Files,
  FileText,
  Fingerprint,
  Footprints,
  GitMerge,
  IdCard,
  LockKeyhole,
  MessageCircleQuestionMark,
  MessageSquareQuote,
  QrCode,
  ScanText,
  Send,
  ShieldCheck,
  Smartphone,
  TextSearch,
  UserRoundCheck,
  UserRoundSearch,
  Vote,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import {
  BiLogoAws,
  BiLogoDjango,
  BiLogoMongodb,
  BiLogoNodejs,
  BiLogoPostgresql,
  BiLogoPython,
  BiLogoReact,
  BiLogoTypescript,
} from "react-icons/bi";
import { SiExpress } from "react-icons/si";
import type { LineId, skills } from "@/data/portfolio";

/** Each project summed up in four icons, from start to result. */
export const flowIcons: Record<LineId, [LucideIcon, LucideIcon, LucideIcon, LucideIcon]> = {
  F: [FileText, ShieldCheck, UserRoundSearch, Check],
  E: [QrCode, Fingerprint, IdCard, LockKeyhole],
  M: [Files, ScanText, TextSearch, MessageSquareQuote],
  S: [MessageCircleQuestionMark, Bot, UserRoundCheck, Send],
  H: [Smartphone, AudioWaveform, Vote, Footprints],
};

type SkillIcon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

export const skillIcons: Record<(typeof skills)[number]["icon"], SkillIcon> = {
  node: BiLogoNodejs,
  typescript: BiLogoTypescript,
  python: BiLogoPython,
  express: SiExpress,
  django: BiLogoDjango,
  postgres: BiLogoPostgresql,
  mongodb: BiLogoMongodb,
  aws: BiLogoAws,
  ai: BrainCircuit,
  security: ShieldCheck,
  cicd: GitMerge,
  react: BiLogoReact,
};
