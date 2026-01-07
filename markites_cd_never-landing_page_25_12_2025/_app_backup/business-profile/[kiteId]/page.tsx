async function getBusiness(kiteId: string) {
  try {
    const res = await fetch(
      'https://0n9knrzgrd.execute-api.us-east-1.amazonaws.com/dev/api/businesses',
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (data.success && data.data) {
      return data.data.find(
        (b: any) => b.kiteId?.toLowerCase() === kiteId.toLowerCase()
      );
    }
    return null;
  } catch (error) {
    console.error('Failed to fetch business:', error);
    return null;
  }
}

export default async function BusinessProfilePage({
  params,
}: {
  params: { kiteId: string };
}) {
  const { kiteId } = params;
  const business = await getBusiness(kiteId);

  const deepLink = `markites://business-profile/${kiteId}`;
  const appStoreUrl = 'https://apps.apple.com/app/markites/id123456789';
  const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.markites.app';
  const title = business?.name || 'Open in Markites';
  const description =
    business?.description || 'View this business in the Markites app.';
  const logo =
    business?.logo || 'https://www.markites.com/assets/MARKITES-2.png';
  const ogImage =
    business?.logo || 'https://www.markites.com/assets/MARKITES-2.png';

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} | Markites</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta name="apple-itunes-app" content={`app-id=123456789, app-argument=${deepLink}`} />
        <style>{`
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #000;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            padding: 16px;
          }
          .card {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(10px);
            border-radius: 24px;
            padding: 48px 32px;
            max-width: 420px;
            width: 100%;
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 18px 48px rgba(0, 0, 0, 0.35);
          }
          .logo {
            width: 100px;
            height: 100px;
            border-radius: 20px;
            object-fit: cover;
            margin: 0 auto 24px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            background: #0f0f0f;
          }
          h1 { font-size: 26px; margin-bottom: 8px; font-weight: 700; }
          .kite-id { color: #4CAF50; font-size: 16px; margin-bottom: 16px; }
          .description { color: #a0a0b0; margin-bottom: 32px; line-height: 1.6; font-size: 15px; }
          .btn {
            display: inline-block;
            padding: 16px 48px;
            background: linear-gradient(135deg, #4CAF50, #2E7D32);
            color: white;
            text-decoration: none;
            border-radius: 30px;
            font-weight: 600;
            font-size: 16px;
            box-shadow: 0 8px 24px rgba(76, 175, 80, 0.4);
            transition: transform 0.12s ease, box-shadow 0.12s ease;
          }
          .btn:hover { transform: translateY(-1px); box-shadow: 0 12px 26px rgba(76, 175, 80, 0.45); }
          .stores { margin-top: 32px; }
          .stores p { color: #666; font-size: 14px; margin-bottom: 12px; }
          .store-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
          .store-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 10px 20px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 12px;
            color: white;
            text-decoration: none;
            font-size: 14px;
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
        `}</style>
      </head>
      <body>
        <div className="card">
          {business ? (
            <>
              <img className="logo" src={logo} alt={business.name} />
              <h1>{business.name}</h1>
              <p className="kite-id">@{business.kiteId}</p>
              {business.description && (
                <p className="description">{business.description}</p>
              )}
            </>
          ) : (
            <>
              <img className="logo" src="/assets/MARKITES-2.png" alt="Markites logo" />
              <h1>Open in Markites</h1>
              <p className="kite-id">@{kiteId}</p>
              <p className="description">View this business in the Markites app.</p>
            </>
          )}
          <a href={deepLink} className="btn">Open in App</a>
          <div className="stores">
            <p>Don&apos;t have the app?</p>
            <div className="store-btns">
              <a href={appStoreUrl} className="store-btn">🍎 App Store</a>
              <a href={playStoreUrl} className="store-btn">🤖 Google Play</a>
            </div>
          </div>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                setTimeout(function() {
                  window.location.href = "${deepLink}";
                }, 1000);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}

