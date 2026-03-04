# Assignment 1 — REST Service Performance (In-Memory vs MongoDB)

## Overview
This project implements a RESTful service with two interchangeable storage backends:
- In-memory repository (Map-based)
- MongoDB repository (Mongoose)

The backend is selected via environment variables to enable fair performance comparison under load.

## Requirements
- Node.js (npm)
- MongoDB Community (optional, for Mongo backend)
- Artillery (installed via devDependencies)

## Install
```bash
npm install