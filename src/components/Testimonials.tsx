import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    title: "Surprised at the result",
    text: "So easy peasy to use! In just 5 minutes like shampoo I can apply and it leaves my hair so shiny and wonderful! Totally recommended for people like me who can’t get roots touched up every other week! Thanks BBLUNT!",
    name: "Amaira Joe",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 2,
    title: "Last Longing Hair Colour!",
    text: "My friend suggested me use this hair colour, and I tried it. Guess what? I was shocked as it gives a smooth glossy & nourished finish, covers grey hairs, and looks natural. The colour easily lasted for more than two months, unlike other brands in the market.",
    name: "Nikita Advani",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    title: "Love this Intense Moisture Range!",
    text: "The first impression after using the shampoo is really impressive. It gives smoothness & hydration and also helps to reduce dryness from my dry and color-treated hair. I highly recommend it to everyone with dry and damaged hair.",
    name: "Anita Agrawal",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="ts-section">

      <h2 className="ts-heading">
        What our <span>customers</span> are saying?
      </h2>

      <div className="ts-grid">

        {testimonials.map((item) => (
          <div className="ts-card" key={item.id}>

            {/* CARD CONTENT */}
            <div className="ts-card-box">

              <h3>{item.title}</h3>

              <p>{item.text}</p>

              {/* STARS */}
              <div className="ts-stars">
                ★★★★★
              </div>

              {/* QUOTE ICON */}
              <div className="ts-quote">❝</div>

            </div>

            {/* USER */}
            <div className="ts-user">
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Testimonials;
