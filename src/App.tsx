import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-white">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          🌹
        </div>
      ))}

      <div className="hero-section">
        <div className="hero-content">
          <div className="animate-fade-in">
            <h1 className="hero-title">
              Happy Rose Day, My Love
            </h1>
            <div className="text-6xl mb-8 animate-float">🌹</div>
            <p className="hero-subtitle">
              Just like this rose, my love for you grows more beautiful every day.
            </p>
          </div>
        </div>
      </div>

      <section className="section-padding bg-white/70 backdrop-blur-sm">
        <div className="container-custom">
          <div className="love-message">
            <p className="message-text">
              You are the reason my days are brighter, my smiles are real, and my heart feels at home.
              Every moment with you is a treasure, every laugh we share is a melody, and every day beside you
              is a blessing I never want to take for granted.
            </p>
            <p className="message-text mt-6">
              Your presence in my life is like the gentle fragrance of a rose—soft, beautiful, and unforgettable.
              You've painted my world in colors I never knew existed, and filled my heart with a love I never
              thought possible.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-pink-50/50 to-rose-50/50">
        <div className="container-custom">
          <h2 className="section-title">The Language of Roses</h2>
          <div className="rose-grid">
            <div className="rose-card group">
              <div className="rose-icon text-red-500">🌹</div>
              <h3 className="rose-card-title">Red Rose</h3>
              <p className="rose-card-text">
                Symbolizes deep love, passion, and romance. It says "I love you" in the most timeless way.
              </p>
            </div>

            <div className="rose-card group">
              <div className="rose-icon text-pink-400">🌹</div>
              <h3 className="rose-card-title">Pink Rose</h3>
              <p className="rose-card-text">
                Represents grace, elegance, and admiration. It expresses gentle emotions and appreciation.
              </p>
            </div>

            <div className="rose-card group">
              <div className="rose-icon text-white drop-shadow-md">🌹</div>
              <h3 className="rose-card-title">White Rose</h3>
              <p className="rose-card-text">
                Signifies purity, innocence, and new beginnings. It represents eternal love and devotion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/70 backdrop-blur-sm">
        <div className="container-custom text-center">
          <h2 className="section-title mb-8">A Special Message</h2>
          {!showSurprise ? (
            <button
              onClick={() => setShowSurprise(true)}
              className="surprise-button"
            >
              Click to See How Much I Love You ❤️
            </button>
          ) : (
            <div className="surprise-reveal">
              <div className="text-8xl mb-6 animate-heartbeat">
                ❤️
              </div>
              <p className="surprise-text">
                "In a sea of people, my eyes will always search for you. In a sky full of stars,
                you'll always be my brightest one. In this lifetime and beyond, you'll always be
                the one my heart chooses."
              </p>
              <div className="hearts-container">
                <Heart className="floating-heart" fill="currentColor" />
                <Heart className="floating-heart" fill="currentColor" style={{ animationDelay: '0.5s' }} />
                <Heart className="floating-heart" fill="currentColor" style={{ animationDelay: '1s' }} />
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-rose-100/50 to-pink-100/50">
        <div className="container-custom text-center">
          <div className="final-note">
            <div className="text-6xl mb-6 animate-heartbeat">
              <Heart className="inline-block text-red-500" fill="currentColor" size={64} />
            </div>
            <p className="final-text">
              This Rose Day is special because of you.
            </p>
            <p className="final-text mt-4">
              Today, tomorrow, and always — I choose you.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-text">Made with ❤️ just for you</p>
        <p className="footer-signature">— Yours Forever</p>
      </footer>
    </div>
  );
}

export default App;
