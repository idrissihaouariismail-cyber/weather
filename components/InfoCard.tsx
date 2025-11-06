
import React from 'react';
import { Icon as LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  unit: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ icon: Icon, label, value, unit }) => {
  return (
    <div className="bg-dark-card rounded-xl p-4 flex flex-col justify-between">
      <div className="flex items-center text-text-secondary">
        <Icon className="w-4 h-4 mr-2" />
        <span className="text-sm">{label}</span>
      </div>
      <div className="mt-2">
        <span className="text-xl font-bold text-text-primary">{value}</span>
        <span className="text-md text-text-secondary ml-1">{unit}</span>
      </div>
    </div>
  );
};

export default InfoCard;
