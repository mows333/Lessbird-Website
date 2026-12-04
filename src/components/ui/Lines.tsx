import { Fragment } from "react";

/** Schlagzeilen aus dem Wörterbuch dürfen mit \n ihren eigenen Umbruch
 *  setzen — jede Sprache bricht an einer anderen Stelle sinnvoll um. */
export default function Lines({ text }: { text: string }) {
  const parts = text.split("\n");
  return (
    <>
      {parts.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}
