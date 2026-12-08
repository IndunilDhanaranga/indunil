import { ImageResponse } from 'next/og';

export const alt = 'Indunil Dhanaranga - Laravel/PHP Software Engineer in Sri Lanka';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          padding: 72,
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#f0f7fb',
          background: 'linear-gradient(135deg, #09131c 0%, #122b38 60%, #2c2050 100%)',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: '#57d7df', fontSize: 24, letterSpacing: 5 }}>
          SOFTWARE ENGINEER · SRI LANKA
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 700 }}>Indunil Dhanaranga</div>
          <div style={{ display: 'flex', marginTop: 22, color: '#bdcbd4', fontSize: 32 }}>
            Laravel/PHP · Multi-tenant ERP · CRM
          </div>
        </div>
        <div style={{ display: 'flex', color: '#a7b8c3', fontSize: 22 }}>
          Software Engineer Level 3 / Team Lead
        </div>
      </div>
    ),
    size
  );
}
