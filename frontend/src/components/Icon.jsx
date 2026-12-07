import {
  BadgePercent, Binary, Braces, Cake, Calculator, CaseSensitive, ChartNoAxesColumnIncreasing,
  Activity, BatteryCharging, Cable, CircuitBoard, CircleDollarSign, Clock3, CodeXml, Cpu,
  FileText, Fingerprint, Gauge, GitCompareArrows, HardDrive, KeyRound, Landmark, Link, ListX,
  Percent, PlugZap, QrCode, Radio, ReceiptIndianRupee,
  Ruler, Sheet, Shuffle, Sparkles, TextQuote, Thermometer, Table, Timer, Weight, Waves, Zap
} from "lucide-react";

const icons = {
  BadgePercent, Binary, Braces, Cake, Calculator, CaseSensitive, ChartNoAxesColumnIncreasing,
  Activity, BatteryCharging, Cable, CircuitBoard, CircleDollarSign, Clock3, CodeXml, Cpu,
  FileText, Fingerprint, Gauge, GitCompareArrows, HardDrive, KeyRound, Landmark, Link, ListX,
  Percent, PlugZap, QrCode, Radio, ReceiptIndianRupee,
  Ruler, Sheet, Shuffle, Sparkles, Thermometer, Table, Timer, Weight, Waves, Zap
};

export default function Icon({ name, size=20, ...props }) {
  const Component = icons[name] || Sparkles;
  return <Component size={size} strokeWidth={1.8} {...props} />;
}
