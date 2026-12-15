import { useEffect, useState } from "react";

type Segment = { text: string; className?: string };

const START_DELAY = 500; // ms before the first letter
const LETTER_DELAY = 60; // ms between letters

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Typewriter({ segments }: { segments: readonly Segment[] }) {
  const fullText = segments.map((s) => s.text).join("");
  const total = fullText.length;
  const [count, setCount] = useState(() => (prefersReducedMotion() ? total : 0));

  useEffect(() => {
    if (count >= total) return;
    const timer = setTimeout(() => setCount(count + 1), count === 0 ? START_DELAY : LETTER_DELAY);
    return () => clearTimeout(timer);
  }, [count, total]);

  let start = 0;
  return (
    <>
      {/* Screen readers get the whole sentence at once. */}
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {segments.map(({ text, className }, i) => {
          const typed = Math.min(Math.max(count - start, 0), text.length);
          const end = start + text.length;
          const isLast = i === segments.length - 1;
          const hasCaret = count >= start && (count < end || isLast);
          start = end;
          return (
            <span key={i} className={className}>
              {text.slice(0, typed)}
              {hasCaret && (
                <span className="relative">
                  <span className="absolute top-[0.1em] left-[0.06em] h-[0.95em] w-[0.08em] animate-caret bg-accent motion-reduce:animate-none" />
                </span>
              )}
              {/* Letters not typed yet stay invisible but keep their space, so nothing jumps. */}
              <span className="invisible">{text.slice(typed)}</span>
            </span>
          );
        })}
      </span>
    </>
  );
}

// import { useEffect, useState } from "react";

// interface ITypeWriter {
//    segments : Segment[]
// }

// interface Segment {
//     text : string;
//     className?: string;
//     length?: number;
// }

// export const Typewriter = (props: ITypeWriter)=>{
//     const {segments} = props;
//     let [count,setCount] = useState(0);
//     const fullText = segments.map((s) => s.text).join("");
//     const total = fullText.length;

//     useEffect(()=>{
//       console.log("count",count)
//         if (count >= total)return;
//         let timer = setTimeout(()=>{
//             console.log("timeout")
//             setCount(count+1)
//         }, 500);

//         return ()=> clearTimeout(timer);

//     },[count])
   
//     let start = 0;
//     return <div>
//         {segments.map(segment => {
            
//             let typed = Math.min(Math.max(count-start,0), segment.text.length);
//             start = start + typed;
//             let visible_text = segment.text.slice(0,typed);
//             let invisible_text = segment.text.slice(typed)
//             let showCirsor = count === 0|| (count - start) === 0; 
//             console.log(visible_text)
//             return <span className={segment.className || ""}>
//                 <span>
//                     <span>{visible_text}</span>
//                    <span className="relative">
//                   {showCirsor && <span className="absolute top-[0.1em] left-[0.06em] h-[0.95em] w-[0.08em] animate-caret bg-accent motion-reduce:animate-none" />}
//                  </span>
//                 </span>
//                 <span className="invisible">{invisible_text}</span>
//                 </span>
//         })}
//     </div>

// }


