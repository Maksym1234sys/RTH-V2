import type { ReactNode } from "react";

type StartScreenProps = {
  greeting: string;
  children: ReactNode;
};

export function StartScreen({ greeting, children }: StartScreenProps) {
  return (
    <section className="start-screen">
      <div className="start-screen__head">
        <p className="start-screen__eyebrow">RTH-V2 · local red team harness</p>
        <h1 className="start-screen__title">{greeting}</h1>
      </div>
      {children}
    </section>
  );
}
