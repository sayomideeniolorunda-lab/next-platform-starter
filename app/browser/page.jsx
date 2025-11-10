'use client';

import { useState } from 'react';

export default function RetroBrowser() {
  const [url, setUrl] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');

  const handleNavigate = () => {
    if (!url.trim()) return;

    let targetUrl;
    if (url.includes('.') && !url.includes(' ')) {
      targetUrl = url.startsWith('http') ? url : 'https://' + url;
    } else {
      targetUrl = 'https://www.google.com/search?q=' + encodeURIComponent(url);
    }

    setCurrentUrl(`/api/proxy?url=${encodeURIComponent(targetUrl)}`);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNavigate();
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #ff6ec7, #736efe)',
      fontFamily: "'Courier New', monospace",
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      minHeight: '100vh',
      margin: 0,
      padding: '20px',
      textAlign: 'center',
    }}>
      <h1 style={{
        fontSize: '2em',
        textShadow: '3px 3px 0 #000',
        marginBottom: '0.5em',
        color: '#00ffcc',
      }}>🚀 Retro Browser</h1>
      
      <div style={{
        width: '90%',
        maxWidth: '1200px',
        height: '80vh',
        border: '10px solid #00ffcc',
        borderRadius: '15px',
        background: '#000',
        boxShadow: '0 0 20px rgba(0, 255, 255, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px',
      }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type URL or search term..."
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '1.1em',
              border: '2px solid #00ffcc',
              borderRadius: '5px',
              background: '#111',
              color: '#00ffcc',
              outline: 'none',
            }}
          />
          <button
            onClick={handleNavigate}
            style={{
              padding: '10px 30px',
              fontSize: '1em',
              border: 'none',
              borderRadius: '5px',
              background: '#00ffcc',
              color: '#000',
              cursor: 'pointer',
              transition: '0.2s',
              fontWeight: 'bold',
            }}
          >
            Go!
          </button>
        </div>
        
        <div style={{
          flexGrow: 1,
          background: '#111',
          border: '5px solid #00ffcc',
          borderRadius: '10px',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          {currentUrl ? (
            <iframe
              src={currentUrl}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
              }}
              title="Browser Frame"
            />
          ) : (
            <p style={{ color: '#00ffcc', fontSize: '1.2em' }}>
              Enter a URL or search term to get started
            </p>
          )}
        </div>
      </div>

      <footer style={{
        fontSize: '0.9em',
        color: '#fff',
        opacity: 0.7,
        marginTop: '20px',
      }}>Made with 💾 by You</footer>
    </div>
  );
}
