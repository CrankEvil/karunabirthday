import { awards } from "../data/birthdayData";

export default function AchievementAwards() {
  return (
    <section className="min-h-screen py-32 px-8">

      <h1 className="title-font text-7xl text-center text-gradient mb-20">
        Achievement Awards
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {awards.map((award, index) => (

          <div
            key={index}
            className="
            glass
            p-10
            rounded-3xl
            text-center
            gold-glow"
          >
            🏆

            <h2 className="text-3xl mt-4">
              {award}
            </h2>

          </div>

        ))}

      </div>

    </section>
  );
}