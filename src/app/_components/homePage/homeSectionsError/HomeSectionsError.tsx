import { AlertCircle } from "lucide-react";

export default function HomeSectionsError(prop: { title: string }) {
  return (
      <div className="w-full flex flex-col items-center justify-center min-h-100 px-6 text-center">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-50 text-red-500 mb-6">
          <AlertCircle size={40} strokeWidth={2} />
        </div>

        <h2 className="text-2xl font-bold text-[#1e293b] mb-2">
          Oops! Something went wrong.
        </h2>
        <p className="text-[#64748b] text-[15px] max-w-md mb-8 leading-relaxed">
          We couldn't load the {prop.title.toLowerCase()} at this time. This might be due to a
          poor network connection or a temporary server issue.
        </p>
      </div>
  );
}
