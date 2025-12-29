
import React from 'react';
import { 
  Activity, Stethoscope, HeartPulse, Tablets, 
  Scan, BicepsFlexed, Baby, Calendar, Phone, Mail, MapPin 
} from 'lucide-react';

export const DynamicIcon = ({ name, className }: { name: string, className?: string }) => {
  const icons: any = { 
    Activity, Stethoscope, HeartPulse, Tablets, 
    Scan, BicepsFlexed, Baby, Calendar, Phone, Mail, MapPin 
  };
  const Icon = icons[name] || Activity;
  return <Icon className={className} />;
};
