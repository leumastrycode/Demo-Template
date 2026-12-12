import { icons, type IconName } from "@/components/icons";

/** Render ikon lucide dari nama string yang ada di config/content.ts. */
export default function ContentIcon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
