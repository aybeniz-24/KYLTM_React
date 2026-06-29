import strukturImg from "../assets/Struktur.png";

function Struktur() {
  return (
    <section className="orgSection">

      <h2 className="orgTitle">
        Struktur
      </h2>

      <div className="strukturImageBox">
        <img
          src={strukturImg}
          alt="Struktur"
          className="strukturImage"
        />
      </div>

    </section>
  );
}

export default Struktur;