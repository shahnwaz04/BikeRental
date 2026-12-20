# 🚲 Bike Rental System – MyRide

A full-stack bike rental platform that allows users to explore available bikes, check availability, and submit booking requests.

## ✨ Features

- Browse available bikes.
- View bike details.
- Check bike availability.
- Submit bike booking requests.
- Full-stack application with frontend and backend integration.

## 🛠️ Tech Stack

- **Frontend:** React, JavaScript, HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Image Management:** ImageKit (if configured in your project)

## ⚙️ How to Setup & Run This Project

### Prerequisites

Install Node.js if it is not already installed.

1. Visit https://nodejs.org/en/download/
2. Download the Node.js installer.
3. Run the installer and complete the installation.

### 1. Clone the Repository

```bash
git clone https://github.com/shahnwaz04/BikeRental.git
cd BikeRental
```

Open the project folder in VS Code.

### 2. Setup the Server

**Step 1:** Set up MongoDB and obtain your MongoDB connection URI.

MongoDB Atlas: https://www.mongodb.com/cloud/atlas/register

**Step 2:** If ImageKit is used in your backend, create an account:

https://imagekit.io/

**Step 3:** Create a `.env` file inside the server folder and add your configuration:

```env
MONGODB_URI=your_mongodb_connection_string
# Add your ImageKit credentials if required:
PUBLIC_KEY=your_public_key
PRIVATE_KEY=your_private_key
URL_ENDPOINT=your_url_endpoint
```

Keep your actual credentials private. Never upload your `.env` file to GitHub.

**Step 4:** Open the server folder in the integrated terminal.

**Step 5:** Install dependencies:

```bash
npm install
```

**Step 6:** Start the server:

```bash
npm run server
```

Make sure the server is running before starting the client.

### 3. Setup the Client

**Step 1:** Open a new terminal and navigate to the client folder:

```bash
cd client
```

**Step 2:** Install dependencies:

```bash
npm install
```

**Step 3:** Start the client:

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## 🎥 Video Tutorial

Project setup and deployment tutorial:

[Watch Deployment Tutorial](https://youtu.be/tBObk72EYYw?t=35413)

## 🚀 Deployment

For deployment guidance, refer to the video tutorial above, starting at **09:50:13**.

## 🔗 Useful Links

- [GitHub Repository](https://github.com/shahnwaz04/BikeRental)
- [Node.js](https://nodejs.org/en/download/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
- [ImageKit](https://imagekit.io)
- [More Projects – GreatStack](https://greatstack.dev/source-code)

---

**Developed by Md Shahnwaz**
