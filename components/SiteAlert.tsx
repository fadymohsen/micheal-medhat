export default function SiteAlert({
  text = 'PRIVATE PORTFOLIO REVIEW — proposals and restricted visuals require clearance before public launch',
}: {
  text?: string;
}) {
  return (
    <div className="site-alert">
      <span className="dot" />
      {text}
    </div>
  );
}
