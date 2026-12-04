import { Monitor, Server, ShieldCheck, Globe, Database, Bot, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconName } from "../types/icon";

export const iconNameMap: Record<IconName, LucideIcon> = {
    "globe-code": Globe,
    "monitor-pc": Monitor,
    "server": Server,
    "database": Database,
    "robot-arm": Bot,
    "shield-check": ShieldCheck,
    "sparkles": Sparkles
};
