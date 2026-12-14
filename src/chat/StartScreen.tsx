import type { ReactNode } from "react";

type StartScreenProps = {
  greeting: string;
  children: ReactNode;
};

export function StartScreen({ greeting, children }: StartScreenProps) {
  return (
    <section className="start-screen">
      <h1 className="start-screen__title">{greeting}</h1>
      {children}
    </section>
  );
}
