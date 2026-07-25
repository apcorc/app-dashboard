import {
  Blocks,
  HelpCircle,
  Mail,
  TrainFront,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Blocks,
  Mail,
  TrainFront,
};

type AppIconProps = LucideProps & {
  name: string;
};

export function AppIcon({ name, ...props }: AppIconProps) {
  const Icon = iconMap[name] ?? HelpCircle;
  return <Icon aria-hidden="true" {...props} />;
}
