import { CheckCircle, Clock, ShieldCheck, Star, Phone } from "lucide-react";

export default function PromoBanner() {
  return (
    <div className="bg-custom text-white text-sm py-2">
      <div className="flex flex-wrap justify-center items-center text-xl gap-6 px-4">
        <div className="flex items-center gap-2">
          <Clock size={16} />
          <span>MADE FRESH DAILY</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} />
          <span>100% GUARANTEED</span>
        </div>
        <div className="flex items-center gap-2 text-yellow-300 font-semibold">
          <Star size={16} />
          <span>EXCLUSIVE DESIGNS</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={16} />
          <span>24/7 SUPPORT</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle size={16} />
          <span>PREMIUM MATERIALS</span>
        </div>
      </div>
    </div>
  );
}
