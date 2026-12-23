# Mukeshkumar Boominathan

[View my portfolio](https://a-iportfolio-sigma.vercel.app/) · [Projects](https://a-iportfolio-sigma.vercel.app/#projects) · [Email me](mailto:mukeshkumarb107@gmail.com)

I use this site to share what I’ve built, where I’ve worked, and what I learned along the way. You can also ask the chat assistant about my projects and internships.

My latest project is [Cashthenics](https://cashthenics.onrender.com/). I built it for my roommate. Once we’ve paid rent and mess fees, how much can we spend today and still make it to the end of the month? The app puts that number next to the habits we’re trying to keep up with.

The first time my roommate tried it, he got a connection error. I’d given the app 10 seconds to get a response. The server could take a minute to wake up. That’s still worth knowing if you [try the app](https://cashthenics.onrender.com/) after it’s been idle.

[Cashthenics has its own repository](https://github.com/MUKESH-KUMAR-BOOMINATHAN/CASHTHENICS). This one contains the portfolio and its chat service.

## Run the portfolio locally

With Node.js 20.9 or newer and npm installed, run these commands from the repository root.

```sh
cd frontend
npm ci --legacy-peer-deps
npm run dev
```

Open [localhost:3000](http://localhost:3000). The project cards, experience and other sections work without the chat service. Their content lives in [frontend/src/data](frontend/src/data).

## Enable chat

In a second terminal, start in the repository root. The API uses Python 3.12 or newer and [uv](https://docs.astral.sh/uv/).

```sh
cd backend
uv sync
```

Create `backend/.env` from [.env.example](backend/.env.example) and replace the placeholder with a [Gemini API key](https://aistudio.google.com/). Keep the key on the server. Then run the API from `backend`.

```sh
uv run uvicorn app.main:app --reload --port 8000
```

Check [the health endpoint](http://localhost:8000/health). Add this line to `frontend/.env.local` and restart the Next.js dev server.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
```

The chat widget posts questions to `/api/chat`. FastAPI selects portfolio notes for context and streams Gemini’s reply back to the page. The notes are separate from the project cards. The repository includes a saved index in `backend/app/rag/embeddings.json`, so startup doesn’t require an indexing step.
