import {
    Monitor, Server, ShieldCheck, Globe, Database, Bot, Sparkles, KeyRound, Network,
    MessageSquareCode, SearchCheck, ClockArrowUp, Compass, CirclePile, CircleCheck, BadgeCheck, BrainCircuit
} from "lucide-react";
import {
    SiJavascript, SiTypescript, SiAngular, SiReact, SiReactivex, SiRedux, SiHtml5,
    SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiMongoose, SiVitest, SiJest, SiGit,
    SiGithubactions, SiDocker, SiClaude
} from "react-icons/si";
import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import type { IconMilestone, IconName, IconSkillBrand, IconSkillGeneric, IconTransferableSkill } from "../types/icon";

export const iconNameMap: Record<IconName, LucideIcon> = {
    "globe-code": Globe,
    "monitor-pc": Monitor,
    "server": Server,
    "database": Database,
    "robot-arm": Bot,
    "shield-check": ShieldCheck,
    "sparkles": Sparkles
};

export const skillBrandIconMap: Record<IconSkillBrand, IconType> = {
    "javascript": SiJavascript,
    "typescript": SiTypescript,
    "angular": SiAngular,
    "react": SiReact,
    "rxjs": SiReactivex,
    "redux": SiRedux,
    "html": SiHtml5,
    "node.js": SiNodedotjs,
    "express": SiExpress,
    "mysql": SiMysql,
    "mongodb": SiMongodb,
    "mongoose": SiMongoose,
    "vitest": SiVitest,
    "jest": SiJest,
    "git": SiGit,
    "github-actions": SiGithubactions,
    "docker": SiDocker,
    "claude": SiClaude
};

export const skillGenericIconMap: Record<IconSkillGeneric, LucideIcon> = {
    "key-round": KeyRound,
    "network": Network,
    "bot": Bot,
    "message-square-code": MessageSquareCode
};

export const transferableIconMap: Record<IconTransferableSkill, LucideIcon> = {
    "search-check": SearchCheck,
    "rotate-cw-clock": ClockArrowUp,
    "compass": Compass,
    "circle-pile": CirclePile,
    "circle-check": CircleCheck
};

export const milestoneIconMap: Record<IconMilestone, LucideIcon> = {
    "badge-check": BadgeCheck,
    "brain-circuit": BrainCircuit
};
