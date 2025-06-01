import { Badge } from "../ui/badge";

export default function SectionHeader({
  title,
  description,
  icon,
  color,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="flex items-center gap-4 p-1  bg-white border border-emerald-500 rounded-lg">
      <div className={`p-3 rounded-md ${color} text-white`}>{icon}</div>
      <div className="flex-1">
        <h2 className="text-base md:text-2xl text-zinc-700">{title}</h2>
        <p className="font-oxygen text-zinc-500 text-xs">{description}</p>
      </div>
      <Badge variant="outline" className="hidden sm:flex">
        Live Data
      </Badge>
    </div>
  );
}

//         <SectionHeader
//           title="Product Overview"
//           description="Monitor your product catalog and inventory"
//           icon={<Package className="h-5 w-5" />}
//           color="bg-blue-500"
//         />
