# AI Infrastructure Agent — React port

A direct React port of the simple Streamlit chat app, built for
**Node v14.21.3**.

## Setup

```bash
npm install
npm start
```

Runs on `http://localhost:3000`. Backend expected at
`http://localhost:8082/api/chat` (edit `SPRING_BOOT_URL` in `src/App.js` if
different). Enable CORS on the Spring Boot side for `http://localhost:3000`.

## What it matches from the original

- Page title "🖥️ Intelligent DevOps Agent"
- Sidebar: "⚡ Realtime server stats" header, an "Agent Status: Connected ✅"
  metric, and the helper line below it
- Two-column layout (`st.columns([2, 1])`): chat on the left (wider), agent
  command suggestions on the right (narrower), in a bordered container with
  the two example prompts
- Chat: message history, chat input, "Executing Server side Tools" spinner
  state, POSTs `{ message: prompt }` to `SPRING_BOOT_URL` and reads
  `response.reply`
- Same blanket error handling as the original's `except Exception as e`,
  showing "Could not communicate to the spring boot server, something goes
  wrong"
  
  
## To run the devops-agent client

- once we checkout the code, run the npm install command in cmd. Run this command in the folder containing package.json file
- once done with npm install, run the command npm start.
- open the browser and load the application on the port 3000 with the given http url
  http://localhost:3000
  
  
## Make a call to the backend server

- You must ensure the backend server i.e "spring-langchain4J-resourceTracker
" is running first and connected before sending the request from this Client UI.