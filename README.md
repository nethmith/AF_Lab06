# Express.js Social Media Platform

This project is a functional backend for a social media platform, built using Express.js. It features a RESTful API for handling posts, user authentication using JWT, server-side template rendering using Handlebars, and image uploads using Multer. Data is persisted in-memory using JavaScript variables.

## Features Completed
1. **Basic Express.js Server Setup**: Configured a functional Express server listening on a specific port.
2. **RESTful API for Posts**: Endpoints to perform Create, Read, Update, and Delete actions on posts stored in local arrays.
3. **JWT User Authentication**: Login endpoints that authenticate users and protect sensitive REST endpoints dynamically using JWT middleware tokens.
4. **Additional Features**:
   - Server-side page rendering dynamically mapped using the `express-handlebars` templating engine.
   - Multipart file upload functionality for appending images to posts using `multer`.
   - Built-in pagination logic on retrieving endpoints to chunk requests into manageable query pages.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- A REST Client (like [Postman](https://www.postman.com/)) installed for testing APIs.

### Installation & Setup

1. Check out the project and navigate to your directory:
   ```bash
   cd "Lab 06"
   ```

2. Install the necessary dependencies (Express, JSONWebToken, Multer, Express-Handlebars, Cors):
   ```bash
   npm install
   ```

3. Start your Express.js server:
   ```bash
   node server.js
   ```
   *Your server will start locally at http://localhost:3000/*

---

## Testing API Endpoints (Via Postman)

### 1. Identify Existing Users
In this application, users are natively loaded from variables inside `data.js`. Currently, you can log in using:
- **Username:** `admin` | **Password:** `password`
- **Username:** `user` | **Password:** `123`

### 2. Login to Your Account
To create, update, or delete posts, you must authenticate. Send a `POST` request to receive your **JWT Token**.
- **Endpoint:** `POST /api/auth/login`
- **Body (JSON):**
  ```json
  {
      "username": "admin",
      "password": "password"
  }
  ```
- **Response:** You will receive a `{ "token": "eyJh..." }`. **Copy this token**!

### 3. Create a New Post
Use the Authorization headers from the token you received to publish a post to the feed.
- **Endpoint:** `POST /api/posts`
- **Headers:** `Authorization: Bearer <your_copied_token>`
- **Body (`multipart/form-data`):**
  - **Key:** `title` (Text) | **Value:** My first post!
  - **Key:** `content` (Text) | **Value:** This is what my backend looks like.
  - **Key:** `image` (File) | **Select an image from your device**

### 4. Fetch the Feed (Pagination Included)
You can test reading all posts in the timeline without authentication. By default it uses queries to return a sliced subset of pages.
- **Endpoint:** `GET /api/posts?page=1&limit=5`

### 5. Render Server-Side Handlebars
You can physically view the data you added above visually formatted natively by your application engine without a client.
- **URL:** Open your raw browser and navigate to `http://localhost:3000/`. You will see all recently published posts along with visual pagination controls.

### 6. Edit & Delete Existing Posts
*Ensure you provide your authorization token for these routes, as they interact with user variables securely.*
- **Endpoint (Update):** `PUT /api/posts/:id` (Make adjustments to your own published posts).
- **Endpoint (Delete):** `DELETE /api/posts/:id` (Remove your post).

## Dependencies Overview
- `express`: Main backbone processing HTTP transactions.
- `express-handlebars`: Template engine rendering UI layouts to clients.
- `jsonwebtoken`: Signing and verification protocol managing login constraints.
- `multer`: Interception form logic parsing image/binary multipart uploads safely onto local storage directories securely.
- `cors`: Provides header configuration parameters.
