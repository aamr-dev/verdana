import {
  BriefcaseMedical,
  Droplets,
  Flashlight,
  Fuel,
  HeartHandshake,
  MapPin,
  MessagesSquare,
  Phone,
  Plug,
  Power,
  Radio,
  Sprout,
  Thermometer,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "../game/types";

const ICONS: Record<IconName, LucideIcon> = {
  flashlight: Flashlight,
  radio: Radio,
  phone: Phone,
  assembly: MapPin,
  plug: Plug,
  thermometer: Thermometer,
  firstaid: BriefcaseMedical,
  users: Users,
  water: Droplets,
  fuel: Fuel,
  care: HeartHandshake,
  power: Power,
  sprout: Sprout,
  chat: MessagesSquare,
};

/** Design-system icon: 1.75px stroke, round caps, one colour. */
export function Icon({ name, size = 24, label }: { name: IconName; size?: number; label?: string }) {
  const Cmp = ICONS[name];
  return (
    <Cmp
      size={size}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    />
  );
}
