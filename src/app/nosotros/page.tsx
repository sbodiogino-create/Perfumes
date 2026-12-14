export const metadata = {
  title: "Nosotros — PULSO Perfumes",
};

export default function NosotrosPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-4xl font-bold">Nuestra historia</h1>
      <div className="prose-invert mt-6 space-y-5 text-bone-dim">
        <p>
          Creemos que oler bien no tiene por qué ser un lujo. En Argentina,
          perfumarse todos los días suele significar pagar de más por un
          nombre — nosotros preferimos otro camino.
        </p>
        <p>
          En PULSO vas a encontrar fragancias árabes, de diseñador y de
          nicho con una calidad que compite de igual a igual con las marcas
          más caras, a precios pensados para poder usarlas todos los días,
          no solo para una ocasión especial. Elegimos cada marca por su
          calidad y su reputación, y la traemos al mejor precio posible.
        </p>
        <p>
          Nos gusta armar un catálogo amplio para que tengas opciones de
          verdad, pero nunca a costa de la calidad: cada fragancia que
          sumamos pasa nuestro propio filtro, porque queremos que lo que
          compres valga lo que cuesta.
        </p>
        <p>
          Nuestro objetivo es simple: que encuentres tu perfume ideal sin
          vaciar el bolsillo, y que cada vez que lo uses, te sientas bien con
          vos mismo.
        </p>
        <p className="font-display text-xl font-bold text-bone">
          Sentí tu pulso.
        </p>
      </div>
    </div>
  );
}
