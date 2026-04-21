const http = require('http');

const PORT = process.env.PORT || 3000;

const html = `<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Portfolio</title>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Mono:wght@300;400&display=swap" rel="stylesheet">
        <style>
            *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

            :root {
              --bg: #0d0d0d;
              --surface: #141414;
              --border: #2a2a2a;
              --accent: #c8f135;
              --text: #e8e8e8;
              --muted: #666;
            }

            body {
              background: var(--bg);
              color: var(--text);
              font-family: 'DM Mono', monospace;
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 2rem;
              overflow-x: hidden;
            }

            /* Grain overlay */
            body::before {
              content: '';
              position: fixed;
              inset: 0;
              background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
              pointer-events: none;
              z-index: 100;
              opacity: 0.4;
            }

            .card {
              max-width: 680px;
              width: 100%;
              border: 1px solid var(--border);
              background: var(--surface);
              padding: 3.5rem;
              position: relative;
              animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .card::before {
              content: '';
              position: absolute;
              top: -1px; left: 3rem;
              width: 4rem; height: 3px;
              background: var(--accent);
            }

            @keyframes fadeUp {
              from { opacity: 0; transform: translateY(24px); }
              to   { opacity: 1; transform: translateY(0); }
            }

            .tag {
              font-size: 0.65rem;
              letter-spacing: 0.18em;
              text-transform: uppercase;
              color: var(--accent);
              margin-bottom: 1.8rem;
              animation: fadeUp 0.8s 0.1s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            h1 {
              font-family: 'Playfair Display', serif;
              font-size: clamp(2.4rem, 6vw, 3.8rem);
              font-weight: 700;
              line-height: 1.05;
              letter-spacing: -0.02em;
              margin-bottom: 0.4rem;
              animation: fadeUp 0.8s 0.15s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            h1 span {
              color: var(--accent);
            }

            .role {
              font-size: 0.8rem;
              color: var(--muted);
              letter-spacing: 0.06em;
              margin-bottom: 2.4rem;
              animation: fadeUp 0.8s 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .divider {
              border: none;
              border-top: 1px solid var(--border);
              margin: 2rem 0;
              animation: fadeUp 0.8s 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .bio {
              font-size: 0.88rem;
              line-height: 1.85;
              color: #b0b0b0;
              margin-bottom: 2.4rem;
              animation: fadeUp 0.8s 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .skills {
              display: flex;
              flex-wrap: wrap;
              gap: 0.5rem;
              margin-bottom: 2.8rem;
              animation: fadeUp 0.8s 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .skill {
              font-size: 0.7rem;
              letter-spacing: 0.08em;
              padding: 0.35rem 0.75rem;
              border: 1px solid var(--border);
              color: var(--muted);
              transition: border-color 0.2s, color 0.2s;
              cursor: default;
            }

            .skill:hover {
              border-color: var(--accent);
              color: var(--accent);
            }

            .links {
              display: flex;
              gap: 1.2rem;
              animation: fadeUp 0.8s 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .links a {
              font-size: 0.72rem;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              color: var(--text);
              text-decoration: none;
              padding-bottom: 2px;
              border-bottom: 1px solid var(--border);
              transition: border-color 0.2s, color 0.2s;
            }

            .links a:hover {
              color: var(--accent);
              border-color: var(--accent);
            }

            .footer {
              margin-top: 3rem;
              padding-top: 1.5rem;
              border-top: 1px solid var(--border);
              display: flex;
              justify-content: space-between;
              align-items: center;
              animation: fadeUp 0.8s 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .footer-label {
              font-size: 0.65rem;
              letter-spacing: 0.12em;
              color: var(--muted);
              text-transform: uppercase;
            }

            .status {
              display: flex;
              align-items: center;
              gap: 0.5rem;
              font-size: 0.62rem;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              color: var(--muted);
            }

            .dot {
              width: 6px; height: 6px;
              border-radius: 50%;
              background: var(--accent);
              animation: pulse 2s infinite;
            }

            @keyframes pulse {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.3; }
            }
        </style>
    </head>
    <body>
      <div class="card">
        <div class="tag">— Portfolio &amp; carte de visite</div>

        <h1>Sonia<br><span>Corbin.</span></h1>
        <div class="role">Développeuse en formation · Montréal, QC</div>

        <hr class="divider">

        <p class="bio">
          Développeuse en formation, je combine 30 ans d'expérience en gestion, organisation
          et résolution de problèmes avec une passion nouvelle pour le développement logiciel.
          J'aime créer des applications simples, efficaces et bien structurées, autant côté
          backend que côté UI/UX. Curieuse, rigoureuse et créative, je me spécialise dans
          des projets qui allient logique, design et expérience utilisateur.
        </p>

        <div class="skills">
          <span class="skill">Node.js</span>
          <span class="skill">Docker</span>
          <span class="skill">JavaScript</span>
          <span class="skill">Linux</span>
          <span class="skill">Git</span>
          <span class="skill">Express</span>
          <span class="skill">HTML/CSS</span>
          <span class="skill">SQL</span>
          <span class="skill">REST API</span>
          <span class="skill">Agile</span>
          <span class="skill">SCRUM</span>
          <span class="skill">Flutter</span>
          <span class="skill">Dart</span>
          <span class="skill">UI/UX</span>
        </div>

        <div class="links">
          <a href="https://github.com/SoniaCorbin" target="_blank">GitHub</a>
          <a href="mailto:soniacorbin4@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/soniacorbin4/" target="_blank">LinkedIn</a>
        </div>

        <div class="footer">
          <span class="footer-label">Conteneurisé avec Docker</span>
          <span class="status">
            <span class="dot"></span>
            Disponible
          </span>
        </div>
      </div>
    </body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
