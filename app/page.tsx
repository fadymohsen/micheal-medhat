export const dynamic = 'force-static';

export default function ComingSoonPage() {
  return (
    <>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        :root{--bg:#101c26;--bg2:#152631;--surface:#1a2a34;--line:#354651;--ink:#f6f1e9;--muted:#aab5b8;--accent:#d2b16c;--accent2:#8fa59b}
        html,body{height:100%}
        body{
          background:var(--bg);
          color:var(--ink);
          font-family:Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          min-height:100vh;
          padding:40px 24px;
        }
        body::before{
          content:'';
          position:fixed;
          inset:0;
          z-index:-1;
          opacity:.12;
          pointer-events:none;
          background-image:linear-gradient(to right,transparent 0 calc(100% - 1px),var(--line) calc(100% - 1px)),linear-gradient(to bottom,transparent 0 calc(100% - 1px),var(--line) calc(100% - 1px));
          background-size:92px 92px;
        }
        .wrap{
          text-align:center;
          max-width:640px;
          width:100%;
        }
        .eyebrow{
          font-size:.68rem;
          font-weight:800;
          letter-spacing:.22em;
          color:var(--accent);
          text-transform:uppercase;
          margin-bottom:28px;
        }
        h1{
          font-size:clamp(3rem,8vw,5.5rem);
          font-weight:760;
          line-height:1.08;
          letter-spacing:-.04em;
          margin-bottom:24px;
        }
        h1 .outline{
          -webkit-text-stroke:1.3px var(--ink);
          color:transparent;
          display:block;
        }
        h1 .accent{
          color:var(--accent);
          display:block;
        }
        .footer-note{
          position:fixed;
          bottom:22px;
          left:0;
          right:0;
          text-align:center;
          font-size:.6rem;
          letter-spacing:.16em;
          text-transform:uppercase;
          color:color-mix(in srgb,var(--muted) 45%,transparent);
        }
      `}</style>

      <div className="wrap">
        <div className="eyebrow">Michael Medhat</div>
        <h1>
          <span>Something</span>
          <span className="outline">New</span>
          <span className="accent">Is Coming.</span>
        </h1>
      </div>

      <p className="footer-note">michaelmedhat.com &mdash; launching soon</p>
    </>
  );
}
