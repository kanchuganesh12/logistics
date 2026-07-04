import {
  Warehouse, FileArchive, Home, Truck, MapPinned, PackageCheck, Boxes,
  Users, Clock, ShieldCheck, Headphones, BadgeCheck, Lock, Heart,
  CheckCircle2, HelpCircle,
} from 'lucide-react'

const map = {
  Warehouse, FileArchive, Home, Truck, MapPinned, PackageCheck, Boxes,
  Users, Clock, ShieldCheck, Headphones, BadgeCheck, Lock, Heart,
  CheckCircle2, HelpCircle,
}

// Resolve a lucide icon by name string (used from data files).
export default function Icon({ name, ...props }) {
  const Cmp = map[name] || Boxes
  return <Cmp {...props} />
}
