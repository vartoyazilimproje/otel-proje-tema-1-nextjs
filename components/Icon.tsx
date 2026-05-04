import {
  BedDouble,
  BriefcaseBusiness,
  Building2,
  Coffee,
  ConciergeBell,
  Heater,
  Landmark,
  Mountain,
  ParkingCircle,
  Ruler,
  ShieldCheck,
  ShowerHead,
  Snowflake,
  Tv,
  Utensils,
  Wifi
} from "lucide-react";

export const iconMap = {
  bed: BedDouble,
  briefcase: BriefcaseBusiness,
  building: Building2,
  coffee: Coffee,
  concierge: ConciergeBell,
  heater: Heater,
  landmark: Landmark,
  mountain: Mountain,
  parking: ParkingCircle,
  ruler: Ruler,
  shield: ShieldCheck,
  shower: ShowerHead,
  snowflake: Snowflake,
  tv: Tv,
  utensils: Utensils,
  wifi: Wifi
};

export type IconName = keyof typeof iconMap;

export function iconFor(name: string) {
  return iconMap[name as IconName] ?? Landmark;
}
