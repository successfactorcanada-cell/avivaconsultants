import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt     = 'Aviva Consultants — Your global future, engineered.';
export const size    = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width:           '100%',
          height:          '100%',
          display:         'flex',
          flexDirection:   'column',
          justifyContent:  'flex-end',
          padding:         '80px',
          backgroundColor: '#0E1E3D',
          position:        'relative',
          overflow:        'hidden',
        }}
      >
        {/* Background circle */}
        <div
          style={{
            position:     'absolute',
            top:          -200,
            right:        -200,
            width:        700,
            height:       700,
            borderRadius: '50%',
            background:   'radial-gradient(circle, #F5A623 0%, transparent 70%)',
            opacity:      0.15,
          }}
        />
        {/* Eyebrow */}
        <div
          style={{
            fontSize:     20,
            fontWeight:   600,
            color:        '#F5A623',
            marginBottom: 24,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          Education · Immigration · Investment
        </div>
        {/* Wordmark */}
        <div
          style={{
            fontSize:    120,
            fontWeight:  800,
            color:       '#F7F8FC',
            lineHeight:  0.9,
            marginBottom: 32,
          }}
        >
          Aviva<span style={{ color: '#F5A623' }}>.</span>
        </div>
        {/* Tagline */}
        <div style={{ fontSize: 32, color: '#F7F8FC', opacity: 0.7 }}>
          Your global future, engineered.
        </div>
        {/* URL */}
        <div style={{ marginTop: 40, fontSize: 20, color: '#F5A623', opacity: 0.7 }}>
          avivaconsultants.com · Winnipeg, Canada · Est. 2019
        </div>
      </div>
    ),
    { ...size },
  );
}
