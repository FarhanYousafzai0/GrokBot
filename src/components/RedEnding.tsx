/** Heading text with its last word in the site's red. */
export function RedEnding({ text }: { text: string }) {
  const split = text.lastIndexOf(" ") + 1;

  return (
    <>
      {text.slice(0, split)}
      <span className="text-[#E10600]">{text.slice(split)}</span>
    </>
  );
}
