import { Outlet, Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" onClick={close}><span className="brand-mark">t.</span><span>toolsy<span className="brand-dot">.</span></span></Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
        <nav className={open ? "main-nav nav-open" : "main-nav"}>
          <NavLink to="/" onClick={close}>Home</NavLink>
          <NavLink to="/tools" onClick={close}>All tools</NavLink>
          <a href="/#categories" onClick={close}>Categories</a>
          <NavLink to="/facts" onClick={close}>Facts</NavLink>
          <NavLink to="/favourites" onClick={close}>Favourites</NavLink>
        </nav>
      </div>
    </header>
    <main><Outlet/></main>
    <footer className="site-footer">
      <div className="footer-inner">
        <div><Link to="/" className="brand footer-brand"><span className="brand-mark">t.</span><span>toolsy<span className="brand-dot">.</span></span></Link><p>Handy tools, thoughtfully made.<br/>A little help for your everyday.</p></div>
        <div className="footer-right"><span>30 little helpers. Zero sign-up required.</span><span>Made for curious minds <span className="footer-heart">♥</span></span></div>
      </div>
    </footer>
  </>;
}
