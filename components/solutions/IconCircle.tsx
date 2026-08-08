import React from "react";

type IconProps = React.ComponentType<React.SVGProps<SVGSVGElement>>;

export default function IconCircle({ Icon }: { Icon: IconProps }) {
  return (
    <div className="mb-6 flex items-start">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C8A66A] bg-transparent text-[#C8A66A]">
        <Icon className="h-7 w-7" strokeWidth={2} aria-hidden="true" focusable={false} />
      </div>
    </div>
  );
}
