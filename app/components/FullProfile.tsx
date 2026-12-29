export function FullProfile({ children }: { children: React.ReactNode }) {
  return (
    <details className="full-profile">
      <summary className="full-profile__toggle">
        <span className="full-profile__show">Show full profile</span>
        <span className="full-profile__hide">Hide full profile</span>
        <svg
          className="full-profile__arrow"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>
      <div className="full-profile__body">{children}</div>
    </details>
  );
}
