# QuickNotes

A simple note-taking app built with **React** (frontend) and **Node.js + Express** (backend). Users can add, view, and delete notes, with data stored in-memory on the backend.

## Mini Project Questions & Answers

### 1. Explain how React communicates with Node.js in your project
React communicates with the Node.js backend via **HTTP requests** using **Axios**:

- `GET /api/notes` → fetch all notes  
- `POST /api/notes` → add a new note  
- `DELETE /api/notes/:id` → delete a note by ID  

The lifecycle is:  
**request → Node.js processes → response → React updates state**, providing a seamless UI experience.

---

### 2. What is the difference between REST APIs and WebSockets?
- **REST APIs**: Stateless request-response model. React sends a request, the server responds. Ideal for CRUD operations (like notes).  
- **WebSockets**: Persistent bi-directional connection. Useful for real-time updates (like chat apps or live notifications).  

**Usage:** REST for standard CRUD; WebSockets for instant real-time updates without polling.

---

### 3. Describe the role of the event loop in Node.js
The **event loop** allows Node.js to handle multiple I/O operations asynchronously:

- Node.js remains **non-blocking** because I/O operations (like file reads or API calls) are handled via callbacks, promises, or async/await.  
- While waiting for I/O, Node.js can continue processing other requests.

---

### 4. How did you handle async calls or state updates in React?
- Used **`useState`** to manage component state (notes, input, loading, messages).  
- Used **`useEffect`** to fetch notes on component mount asynchronously.  
- Handled backend calls with **async/await** inside functions like `handleAdd` and `handleDelete`, updating state after each successful request.

---

### 5. What could be improved to make this app production-ready?
- **Persistence**: Use a database (MongoDB, PostgreSQL) instead of in-memory storage.  
- **Authentication**: Add user login/signup to save notes per user.  
- **Error Handling**: Improve server and frontend error handling, including validation and user-friendly messages.  
- **UI/UX**: Add loading spinners, interactive notifications, and better styling.  
- **Security**: Enable HTTPS, sanitize inputs, and secure API endpoints.
