import { Link } from "react-router-dom";
import { useStore } from "../Store";

export default function Home() {
  const user = useStore((state) => state.user);
  return <main className="home-page">
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">A CLEARER KIND OF EVERYDAY</span>
        <h1>Make room for<br /><em>what matters.</em></h1>
        <p>Your daily weather and to-dos, together in one calm little space. Plan the day, then get out there.</p>
        <div className="hero-actions"><Link className="button button-primary" to={user ? "/dashboard" : "/signup"}>{user ? "Open your dashboard" : "Get started"}<span aria-hidden="true">→</span></Link><Link className="button button-quiet" to="/dashboard/weather">See the weather</Link></div>
        <div className="hero-note"><span className="note-dot" /> Your day, at a glance</div>
      </div>
      <div className="hero-art" aria-label="A preview of the WeatherTodo dashboard">
        <div className="sun-orb" /><div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="preview-card weather-preview"><span className="preview-label">TUESDAY · SAN FRANCISCO</span><div className="preview-weather"><span>☀</span><strong>21°</strong></div><span className="preview-caption">Sunny with a light breeze</span></div>
        <div className="preview-card task-preview"><span className="preview-label">TODAY’S FOCUS</span><div className="preview-task"><span className="task-check checked">✓</span><span>Morning walk</span></div><div className="preview-task"><span className="task-check" /><span>Send project update</span></div><div className="preview-task"><span className="task-check" /><span>Pick up groceries</span></div><div className="task-progress"><span /></div><small>1 of 3 complete</small></div>
        <span className="sparkle sparkle-one">✳</span><span className="sparkle sparkle-two">✦</span>
      </div>
    </section>
    <section className="feature-strip" aria-label="App features"><div><span className="feature-icon">☼</span><span><strong>Weather that helps</strong><small>Know what the day has in store.</small></span></div><div><span className="feature-icon">✓</span><span><strong>A little more focus</strong><small>Keep the next important thing close.</small></span></div><div><span className="feature-icon">◐</span><span><strong>Easy on the eyes</strong><small>Settle into light or dark mode.</small></span></div></section>
  </main>;
}
