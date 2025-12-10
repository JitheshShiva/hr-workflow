# React + Vite Project 

HR Workflow Builder — Visual Workflow Automation Tool (prototype Model)

The HR Workflow Builder is a fully interactive workflow automation tool developed using React, ReactFlow, Zustand, and Vite. It enables users to visually create HR process workflows through an intuitive drag-and-drop canvas. The system allows teams to design automated sequences such as approvals, tasks, decision flows, and completion stages using a simple node-based interface. The overall objective of the project is to replicate the structure and functionality of modern automation platforms such as Zapier, Make.com, or n8n, but with a streamlined and easy-to-use UI.

Features Overview

The application provides a highly interactive drag-and-drop workflow canvas where users can add Start, Task, Approval, Automated Step, and End nodes. Each node can be moved, connected, renamed, and edited visually. Edges connecting nodes are fully customizable and include smooth bezier curves paired with pill-shaped labels, offering a clean and modern UI. Users can click edges to modify label names, enabling better documentation of workflow transitions.

A node editor panel is available to modify the details of any selected node. All updates are synchronized in real time with the workflow graph through a centralized Zustand store. A validation engine runs continuously and checks the workflow structure for issues such as missing start or end nodes, missing incoming or outgoing connections, unreachable nodes, or invalid configurations. All validation messages are displayed in a dedicated Validation Panel for user review.

The system also includes a simulation engine that visually animates workflow execution. Nodes are highlighted in sequence, edges animate to indicate transitions, and controls are provided to play, pause, resume, or reset the simulation at any time. This allows users to understand the behavior of the workflow before actually implementing it.

For API-level testing, a sandbox environment is provided. This panel serializes the entire workflow graph and sends it to a mock backend API. The backend responds with step-by-step logs of execution, which are displayed in real time to the user. This sandbox area helps verify automation logic, validate graph correctness, and ensure integration readiness.

Finally, workflows can be exported or imported via JSON files, allowing them to be shared, backed up, or version-controlled. This export/import capability ensures that workflows can be reused and documented effectively.

Technology Stack

The front-end application is built entirely with React and uses ReactFlow for canvas and graph rendering. Zustand manages global state, ensuring smooth node updates and validation propagation. The development environment uses Vite for fast bundling and hot reload capabilities. Styling is intentionally minimalistic and relies on handcrafted CSS to maintain a clean and uniform interface.

The backend mock server is implemented using JSON Server, extended through an Express-based configuration to support the custom /simulate endpoint. This backend allows storing workflow data, retrieving saved workflows, recording logs, and simulating workflow execution in a test environment.

Project Structure Explanation

The project follows a modular structure. The components directory contains all UI elements, including the canvas, node definitions, edge components, right-side panels, and sandbox testing tools. The store folder contains Zustand state logic that manages nodes, edges, validation results, and simulation state. Utility functions such as import/export handlers are placed in the utils directory. The backend mock API uses db.json as the storage file and server.cjs as the server configuration.

Local Development Instructions

To run the project locally, the user installs the necessary dependencies and starts the React development environment with the Vite command. Separately, the JSON Server mock backend must be started to expose the workflow, logs, and simulation endpoints. Once both the frontend and backend are running, the application becomes fully functional at the respective localhost URLs.

Simulation API Behavior

The simulation API accepts the workflow graph as JSON and responds with a step-by-step execution log. This log simulates how the workflow would behave during real execution. It is especially useful for debugging automation logic and validating the correctness of branch flows or task sequences.

Interface and User Experience

The UI is designed to be lightweight, visually clear, and highly responsive. The canvas supports zooming, panning, node dragging, and real-time updates. The right panel groups all workflow-related tools including the node editor, validation summary, execution controls, and sandbox tester. Together, these features create a professional workflow-building environment that is easy for both developers and non-technical users to understand.

Deployment Overview

The frontend can be deployed on Vercel using the Vite configuration, with the output directory set to dist. Since JSON Server cannot run on Vercel, the backend must be deployed separately on a provider such as Render or Railway. Once deployed, the frontend must be configured to use the live backend API URL instead of the localhost version. After doing so, the entire workflow builder runs fully online.

Validation Rules Summary

The validation engine ensures that each workflow contains exactly one starting point and at least one ending point. It verifies that no start node receives incoming edges and that no end node produces outgoing edges. It also ensures that every node has valid connections and that no isolated nodes exist in the workflow. These rules help maintain the integrity and logical flow of HR automation processes.

Importance of This Project

This project demonstrates strong skills in building interactive UIs, maintaining complex state, validating graph structures, simulating logic, and integrating frontend systems with backend APIs. It showcases advanced ReactFlow usage, API design, architectural reasoning, and real-world workflow automation logic. The tool can be extended for enterprise usage in HR automation, internal tools, or workflow orchestration systems.

Future Enhancements

The application can be extended to support conditional branches, sub-flows, user authentication, cloud-based workflow storage, and webhook-based automation triggers. These improvements would evolve the system from a prototype into a fully capable no-code automation engine.
Project Name - HR Workflow

A modern React-based workflow designer where users can create HR automation workflows using drag-and-drop nodes, real-time validation, simulation playback, and API sandbox testing.

This tool allows HR teams and automation engineers to construct workflows visually—similar to Zapier, n8n, or Make.com—using a simple canvas and node-based UI.

>> Features
 1. Drag & Drop Workflow Canvas

Create workflows using nodes (Start, Task, Approval, Automated Step, End).

Move, connect, remove nodes interactively.

Clean professional UI inspired by enterprise workflow tools.

 2. Custom Styled Edges

Smooth bezier edges with shadow and pill-style labels.

Edge labels editable through an inline editor.

 3. Node Editor Panel

Edit properties of selected nodes.

Updates reflected instantly on the canvas.

Auto-sync with Zustand global state.

 4. Workflow Validation Engine

Automatically checks for:

Missing Start/End nodes

Missing incoming or outgoing edges

Invalid structures

Nodes not reachable

Validation results appear in the right panel with severity levels.

 5. Simulation Engine

Simulates workflow execution step-by-step:

Node highlighting

Animated edges

Pause / Resume / Reset controls

Sequential execution mode

 6. Sandbox / Mock API Testing

A full testing environment:

Serializes workflow graph

Sends to backend mock API /simulate

Displays real-time execution logs

Helps in integration testing of automation logic

 7. Import / Export Support

Export workflows as JSON files

Import them back into the app

Ready for sharing / backup / versioning

 8. JSON Server Backend (Mock API)

>>Provides:

/workflow (GET/POST)

/logs

/simulate (workflow execution emulator)

>> Tech Stack
     >>Frontend

1)React 19

2)React Flow

3)Zustand

4)Lucide Icons (from react library)

5)Vite (environment)

CSS (custom minimal design)

>>Backend (Mock)

1)JSON Server

2)Express middleware wrapper

📂 Project Structure
hr-workflow/
│
├── public/
├── src/
│   ├── components/
│   │   ├── canvas/
│   │   ├── nodes/
│   │   ├── edges/
│   │   ├── panels/
│   │   ├── sandbox/
│   ├── store/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── db.json              # JSON Server database
├── server.cjs           # Mock API server
├── vite.config.js
├── package.json
└── README.md

 Running Locally
1️ Install dependencies
npm install

2️ Start Frontend
npm run dev

3️ Start Backend (Mock API)
node server.cjs


Backend will run at
 http://localhost:4000/

Frontend will run at
 http://localhost:5173/

 Testing the Simulation API (POST /simulate)
POST http://localhost:4000/simulate
{
  "nodes": [],
  "edges": []
}


Returns:

{
  "steps": [
    "Start node executed",
    "Task node executed",
    "Workflow completed"
  ]
}

>>UI Previews (components involved in the interface)
1)Canvas

2)Drag nodes

3)Connect edges

4)Zoom controls

5)Panels

5)Node editor

Validation errors

Execution playback

Sandbox API tester

>>Deployment steps involved
1)Frontend Deployment (Vercel)

2)Push project to GitHub

3)Import into Vercel

4)Choose Vite preset

5)Build command: npm run build

6)Output: dist

7)Add environment variable:

8)NODE_VERSION = 18

9)Backend Deployment (Render / Railway)

10)Because JSON Server cannot run on Vercel:

11)Deploy server.cjs + db.json to Render.com

Get public API URL

Replace local URLs with cloud URLs in Sandbox Panel

>> Validation Rules
Rule	Description
1)Single Start Node	Must contain exactly one Start node
2)At Least One End Node	Required for workflow completion
3)No Incoming Edges to Start	Invalid workflow
4)No Outgoing Edges from End	Invalid workflow
5)All Nodes Reachable	Prevents isolated nodes
 
 
1>>Why This Project Matters

1)This project demonstrates strong skills in:

2)Building real-world workflow automation tools

3)Advanced React & Zustand state management

4)Graph structure validation

5)UI/UX engineering using ReactFlow

6)Backend mock APIs & simulation engines

7)Clean architecture suitable for enterprise workflows

>>It can be used in:

1)HR departments

2)Automation platforms

3)Internal workflow orchestration

4)Education & research

 >>Future Enhancements

1)User authentication

2)Real database (MongoDB / PostgreSQL)

3)Multi-branch execution

4)Conditional logic nodes

5)Workflow versioning

6)Notifications & webhooks

