import ImproveIcon from "@/components/icons/ImproveIcon";
import { PeformanceInfo } from "@/components/icons/InfoIcon";
import Button from "@/components/shared/Button";
import { motion } from "framer-motion";

interface PerformanceDetailsProps {
  resultDisplay: string;
  detailHeading: string;
  displayResult: () => void;
  performanceObject: {
    score: string;
    strength: string[];
    weakness: string[];
    recommendation: string[];
  };
}

export default function PerformanceDetails({
  resultDisplay,
  detailHeading,
  displayResult,
  performanceObject,
}: PerformanceDetailsProps) {
  
  function renderList(items: string[]) {
    if (!items || items.length === 0) {
      return <FieldDetails details="None" />;
    }
    return items.map((item, idx) => <FieldDetails details={item} key={idx} />);
  }

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: resultDisplay === "performance" ? "0%" : "100%",
      }}
      exit={{ y: "100%" }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
      }}
      className="p-6 fixed inset-0 bg-white overflow-y-scroll flex items-center justify-center pt-6"
    >
      <div className="self-start flex flex-col gap-8 items-start max-w-lg mt-6">
        <div className="flex flex-col items-center justify-center w-full space-y-6">
        <h4 className="text-center text-[#0c0d00] text-xl font-bold">
          {detailHeading}
        </h4>
        <div className="text-[#767676] gap-1">
          <div className="text-center">
            <span className="text-[#0c0d00] text-5xl font-bold">{performanceObject.score}</span>
            <span className="text-sm font-medium">/4</span>
          </div>
        </div>
        </div>

      
        <div className="flex flex-col items-start gap-2">
          <div className="flex items-center gap-1.5">
            <Score />
            <span className="text-[#767676] text-xs font-medium leading-none">
              Strengths
            </span>
          </div>
          <div className="flex flex-col items-start gap-1 text-[#0c0d00]">
            {renderList(performanceObject.strength)}
          </div>
        </div>

        <div className="flex flex-col items-start gap-2">
          <div className="flex items-center gap-1.5">
            <PeformanceInfo />
            <span className="text-[#767676] text-xs font-medium leading-none">
              Weakness
            </span>
          </div>
          <div className="flex flex-col items-start gap-1 text-[#0c0d00]">
            {renderList(performanceObject.weakness)}
          </div>
        </div>

        <div className="flex flex-col items-start gap-2">
          <div className="flex items-center gap-1.5">
            <ImproveIcon />
            <div className="text-[#767676] text-xs font-medium leading-none">
              Recommendations
            </div>
          </div>
          <div className="flex flex-col items-start gap-1 text-[#0c0d00]">
            {renderList(performanceObject.recommendation)}   
          </div>
        </div>

        <Button
          colorScheme="yellow"
          extraStyles="font-bold leading-tight mx-auto"
          onClick={displayResult}
        >
          Okay, Got It
        </Button>
      </div>
    </motion.div>
  );
}

const Score = () => (
  <svg
    width="16"
    height="17"
    viewBox="0 0 16 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.997 9.82201L14.3077 12.0927C14.3618 12.1861 14.3924 12.2913 14.3968 12.3992C14.4012 12.5071 14.3794 12.6145 14.3332 12.7121C14.2869 12.8097 14.2177 12.8946 14.1314 12.9595C14.045 13.0244 13.9443 13.0673 13.8377 13.0847L13.7623 13.092L13.6877 13.0913L11.7323 12.9647L10.8637 14.722C10.8166 14.8173 10.7475 14.8999 10.662 14.9631C10.5765 15.0262 10.4772 15.068 10.3723 15.0849C10.2674 15.1019 10.16 15.0935 10.059 15.0606C9.95801 15.0276 9.86635 14.9709 9.79167 14.8953L9.73701 14.8327L9.68901 14.7593L8.37701 12.488C9.30052 12.43 10.1981 12.1591 10.9996 11.6966C11.801 11.2341 12.4847 10.5926 12.997 9.82201ZM7.61967 12.488L6.30901 14.76C6.256 14.8522 6.18172 14.9303 6.09236 14.9879C6.003 15.0456 5.90116 15.081 5.79533 15.0912C5.6895 15.1014 5.58276 15.0862 5.48401 15.0468C5.38526 15.0074 5.29737 14.945 5.22767 14.8647L5.17701 14.798L5.13434 14.722L4.26501 12.9653L2.31101 13.092C2.20333 13.0991 2.09554 13.0799 1.9969 13.0362C1.89826 12.9924 1.81171 12.9254 1.7447 12.8408C1.67769 12.7562 1.63221 12.6566 1.61218 12.5506C1.59214 12.4445 1.59815 12.3352 1.62967 12.232L1.65634 12.1607L1.68967 12.094L3.00167 9.82134C3.51368 10.5919 4.19693 11.2336 4.99804 11.6963C5.79914 12.159 6.69639 12.4295 7.61967 12.488ZM7.99967 1.83334L8.15967 1.83601C9.36895 1.8775 10.5148 2.38705 11.3556 3.25719C12.1964 4.12733 12.6664 5.29002 12.6663 6.50001L12.6643 6.62868L12.6597 6.75668L12.6477 6.92001L12.6303 7.08134L12.6143 7.20001C12.5704 7.48776 12.4997 7.77077 12.403 8.04534L12.3257 8.25068L12.2237 8.48268C11.8463 9.28667 11.2473 9.96628 10.4971 10.4417C9.74685 10.9171 8.87656 11.1686 7.9884 11.1667C7.10023 11.1647 6.23106 10.9094 5.48295 10.4306C4.73485 9.95191 4.13887 9.26966 3.76501 8.46401L3.67834 8.26601L3.64367 8.17734L3.59034 8.03268L3.52701 7.83668C3.5044 7.76077 3.48372 7.6843 3.46501 7.60734L3.42501 7.42668L3.39234 7.24601L3.37901 7.15334L3.35301 6.93801L3.33701 6.69468L3.33301 6.50001C3.33299 5.29002 3.80293 4.12733 4.64372 3.25719C5.48451 2.38705 6.6304 1.8775 7.83967 1.83601L7.99967 1.83334Z"
      fill="#0627EE"
    />
  </svg>
);

const FieldDetails = ({ details }: { details: string }) => (
  <li className="text-sm">{transformLinksInRecommendation(details)}</li>
);


function transformLinksInRecommendation(rec: string): React.ReactNode {
  /**
   * Regex Explanation:
   *
   * (?:...) is a non-capturing group for the two scenarios:
   *   1. Plain link: (https?:\/\/[^\s)]+)
   *   2. Parenthesized link: \((https?:\/\/[^\s)]+)\)
   *
   * We capture the actual URL in a group so we can unify repeated references.
   */
  const urlRegex = /(?:\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+))/g;

  const elements: React.ReactNode[] = [];
  let linkMap = new Map<string, number>(); // URL -> bracket index
  let nextRef = 1;
  let cursor = 0;

  let match;
  while ((match = urlRegex.exec(rec)) !== null) {
    // match[1] is the URL if it was inside parentheses
    // match[2] is the URL if it was a plain link
    const rawUrl = match[1] || match[2];

    const matchStart = match.index;
    const matchEnd = matchStart + match[0].length;

    // Push everything before this match as plain text
    elements.push(rec.slice(cursor, matchStart));

    if (!linkMap.has(rawUrl)) {
      linkMap.set(rawUrl, nextRef++);
    }
    const refNumber = linkMap.get(rawUrl);

    // Insert bracket anchor
    // We'll keep the original text of match[0] except we replace it with [N](URL)
    // Or if you prefer, you can remove the parentheses and just show:
    // "[N](rawUrl)"
    elements.push(
      <a
        key={`${rawUrl}-${refNumber}`}
        href={rawUrl}
        target="_blank"
        rel="noreferrer"
        style={{ marginRight: "4px", color: "#06f" }}
        className="text-blue"
      >
        [{refNumber}]
      </a>
    );
    cursor = matchEnd;
  }

  // Append any remaining text after the last link
  elements.push(rec.slice(cursor));

  return <>{elements}</>;
}