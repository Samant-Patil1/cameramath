interface BadgeProps {
  children: React.ReactNode;
  color?: 'blue' | 'green' | 'purple' | 'orange';
}

const colorMap = {
  blue: 'bg-blue-900 text-blue-200',
  green: 'bg-emerald-900 text-emerald-200',
  purple: 'bg-purple-900 text-purple-200',
  orange: 'bg-orange-900 text-orange-200',
};

export default function Badge({ children, color = 'blue' }: BadgeProps) {
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colorMap[color]}`}>
      {children}
    </span>
  );
}
