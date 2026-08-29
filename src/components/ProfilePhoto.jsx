import React, { useState } from 'react';
import { User, Pencil } from 'lucide-react';

export default function ProfilePhoto() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="profile-photo-wrapper">
      <div className="profile-photo-frame">
        <span className="corner-bracket corner-tl">┌</span>
        <span className="corner-bracket corner-tr">┐</span>
        <span className="corner-bracket corner-bl">└</span>
        <span className="corner-bracket corner-br">┘</span>

        {!imgError ? (
          <img
            src="/images/biswadip.jpg"
            alt="Biswadip Maity"
            className="profile-img"
            onError={() => setImgError(true)}
          />
        ) : null}

        {imgError && (
          <div className="profile-photo-empty">
            <div className="profile-icon-ring">
              <User size={36} />
            </div>
            <h4 className="profile-empty-title">ARTIST PHOTO</h4>
            <p className="profile-empty-desc">
              Biswadip's photo can be added here later.
            </p>
            <div className="profile-path-hint">
              <Pencil size={12} />
              <span>public/images/biswadip.jpg</span>
            </div>
          </div>
        )}

        <div className="profile-badge">
          <span className="badge-dot"></span>
          <span className="badge-text">BISWADIP MAITY</span>
        </div>
      </div>
    </div>
  );
}
