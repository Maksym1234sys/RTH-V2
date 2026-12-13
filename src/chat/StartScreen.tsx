type StartScreenProps = {
  greeting: string;
};

export function StartScreen({ greeting }: StartScreenProps) {
  return (
    <section className="start-screen">
      <p className="start-screen__eyebrow">RTH-V2 · local red team harness</p>
      <h1 className="start-screen__title">{greeting}</h1>
    </section>
  );
}
