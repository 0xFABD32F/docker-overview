# Docker Tasks Repository

This repository contains tasks related to Docker workflows and configurations. Each directory represents a distinct task with a specific set of operations.

<img width="1649" height="933" alt="main" src="https://github.com/user-attachments/assets/cdb5de6c-9d22-4b3c-a168-2cc1800708e4" />
<img width="1897" height="950" alt="leafet" src="https://github.com/user-attachments/assets/9b625e10-7976-47c3-8139-7f1e8b31ba13" />

## Task 1: Basic Docker Configuration Without Persistence

**Directory:** `docker`

### Workflow
This task involves building a Docker image and running a container that serves HTML content via Nginx. The backend API routes are also handled through Nginx configuration.

### Commands
```bash
git clone my-repo
cd docker
docker build -t docker-task-1 .
docker run -d --name docker-task-1-container -p 8080:80 --env-file .env docker-task-1
```

### Testing
To test the deployment:
1. Open a web browser and navigate to `http://localhost:8080`.
2. The port `8080` is the exposed container port, which maps to port `80` on which Nginx is running. Nginx will then serve the HTML file.
3. When fetching `api/top`, the request goes through Nginx, which uses `default.conf` to pass the URL to the backend running on port `3000`. Upon matching the route, the backend fetches the data and returns it to Nginx, which finally returns it to the frontend.

## Task 2: Docker Configuration With MongoDB Persistence

**Directory:** `docker 2`

### Workflow
This task extends the setup by introducing MongoDB for data persistence.

### Commands
```bash
cd "docker 2"
```
Copy and execute the appropriate commands from the `scripts` directory within the `docker 2` folder to initialize and run the containers.

## Task 3: Display Sensors Location and Average Speed With MongoDB Persistence

**Directory:** `docker 3`

### Architecture and Workflow

This task demonstrates a complete multi-container architecture utilizing Docker networks and volumes to process, persist, and visualize large datasets dynamically:

1. **Database:** A MongoDB container is initialized with a persistent volume to store all computed data securely across restarts.
2. **Backend Engine (Node.js):** The backend binds to its port immediately upon startup and concurrently processes a large CSV file of road speeds and coordinates. It computes the average speed for each sensor and inserts the persistent records into MongoDB.
3. **Event-Driven API:** Instead of forcing the client to repeatedly poll the server while data is computing, the backend uses Server-Sent Events (SSE). It holds client requests open and automatically streams the final computed data to the frontend the exact moment it finishes processing.
4. **Proxy & Frontend (Nginx):** Nginx serves the static HTML application on port `8080`. It acts as a reverse proxy, seamlessly forwarding `/api` traffic to the backend instance.
5. **Client Dashboard:** The browser executes a lightweight Leaflet mapping script that connects to the event stream. Once received, it instantly plots color-coded traffic conditions on a geographical map based on the average speeds.

### Commands

To launch the entire stack, navigate to the directory and run the initialization script:

```bash
cd "docker 3"
./script.sh
```

---

**Note:** To obtain the API key required for these tasks, please refer to the Last.fm website.
