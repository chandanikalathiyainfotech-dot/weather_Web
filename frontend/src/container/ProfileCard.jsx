
import { use } from 'react';

export function ProfileCard({ resources }) {
  const quote = use(resources.quotePromise);

  return (
    <>
      <link
        rel="stylesheet"
        href={resources.stylesheet}
        precedence="default"
      />

      <div className="profile-card">
        <img
          src={resources.image}
          alt="Jack Pope"
          width={80}
          height={80}
        />

        <div className="profile-info">
          <p className="name">Jack Pope</p>
          <p className="bio">{quote}</p>
        </div>
      </div>
    </>
  );
}

export function ProfileCardLoading() {
  return (
    <div className="profile-card">
      <div className="avatar-placeholder" />
      <div>
        <p className="name">Loading...</p>
        <p className="bio">Please wait...</p>
      </div>
    </div>
  );
}
