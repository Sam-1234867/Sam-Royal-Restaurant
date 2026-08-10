import { chefData } from '../data/chefData'

function Chefs() {
  return (
    <section id="chefs" className="section chefs-section">
      <div className="section-heading">
        <p className="eyebrow">Meet Our Royal Chefs</p>
        <h2>Experienced hands creating memorable experiences.</h2>
      </div>

      <div className="chefs-grid">
        {chefData.map((chef) => (
          <article className="chef-card" key={chef.id}>
            <img src={chef.image} alt={chef.name} loading="lazy" />
            <div className="chef-card-body">
              <h3>{chef.name}</h3>
              <p className="chef-title">{chef.title}</p>
              <p>{chef.bio}</p>
              <div className="social-links" aria-label="Social links">
                <a href="#" aria-label="Facebook">
                  f
                </a>
                <a href="#" aria-label="Instagram">
                  ig
                </a>
                <a href="#" aria-label="TikTok">
                  tt
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Chefs
