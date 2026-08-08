import IconCircle from "./IconCircle";
import BusinessOutcome from "./BusinessOutcome";
import SignatureBadge from "./SignatureBadge";

type IconProps = React.ComponentType<React.SVGProps<SVGSVGElement>>;

export default function SolutionCard({
  Icon,
  title,
  description,
  outcome,
  signature,
}: {
  Icon: IconProps;
  title: string;
  description: string;
  outcome: string; // kept for backward compatibility if needed
  signature?: boolean;
}) {
  return (
    <article
      tabIndex={0}
      role="article"
      className="group flex h-full flex-col rounded-[28px] bg-[#181C28] p-9 border border-[rgba(255,255,255,0.08)] shadow-[0_18px_60px_-40px_rgba(0,0,0,0.6)] transition duration-[250ms] ease-out hover:-translate-y-1 hover:shadow-[0_28px_80px_-30px_rgba(0,0,0,0.7)] hover:border-[#C8A66A]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] focus:-translate-y-1"
    >
      <div className="mb-2 flex items-center gap-4">
        <IconCircle Icon={Icon} />
        <div className="flex-1">
          {signature ? (
            <div className="mt-0">
              <SignatureBadge />
            </div>
          ) : (
            <div className="h-6" />
          )}
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-white">{title}</h3>

      <p className="mt-4 text-sm leading-7 text-gray-300 flex-1">{description}</p>

      <BusinessOutcome raw={outcome} />
    </article>
  );
}
