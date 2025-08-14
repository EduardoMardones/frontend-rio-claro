import { Button } from "@/components/ui/button";

export default function Pagination() {
  return (
    <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#e9edf5]">
      <div className="text-sm text-[#868fa0]">1-10 of 97</div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-[#868fa0]">Filas por página: 10</div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-[#d1d1d1] bg-transparent">‹</Button>
          <span className="text-sm">1/10</span>
          <Button variant="outline" size="sm" className="border-[#d1d1d1] bg-transparent">›</Button>
        </div>
      </div>
    </div>
  );
}
