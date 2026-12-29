export function FullProfile({ children }: { children: React.ReactNode }) {
  return (
    <details className="full-profile">
      <summary className="full-profile__toggle">
        <span className="full-profile__show">Show full profile</span>
        <span className="full-profile__hide">Hide full profile</span>
      </summary>
      <div className="full-profile__body">{children}</div>
    </details>
  );
}
