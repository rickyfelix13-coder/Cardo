import { Link } from "react-router-dom";
import { SITE } from "../data/site";
import { useStoreConfig } from "../lib/config";
import EmailSignup from "./EmailSignup";

export default function Footer() {
  const config = useStoreConfig();

  return (
    <footer className="site-footer">
      <div className={`wrap footer-grid ${config.freeBeatSignup ? "" : "two"}`}>
        <div>
          <h2>{SITE.name}</h2>
          <p className="muted">
            Beats by {SITE.legalName}. Lease a beat on this site, or browse the full MP3 catalog on Traktrain.
          </p>
        </div>
        <div>
          <h2>Listen and buy</h2>
          <ul>
            <li><Link to="/">Beat store</Link></li>
            <li><Link to="/catalog">Full Catalog</Link></li>
            <li><Link to="/type-beats">Type beats</Link></li>
            <li><a href={SITE.traktrain} target="_blank" rel="noreferrer">Traktrain store</a></li>
            <li><a href={SITE.youtube} target="_blank" rel="noreferrer">YouTube · {SITE.youtubeName}</a></li>
          </ul>
        </div>
        {config.freeBeatSignup ? <EmailSignup compact /> : null}
      </div>
    </footer>
  );
}
