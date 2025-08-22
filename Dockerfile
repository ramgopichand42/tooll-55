# Stage 1: Build React frontend
FROM node:18 AS frontend-build
WORKDIR /app
COPY ./src ./src
COPY package.json package-lock.json ./
RUN npm install && npm run build

# Stage 2: Build backend
FROM node:18 AS backend-build
WORKDIR /app
COPY ./server ./server
COPY package.json package-lock.json ./
RUN npm install --only=production

# Stage 3: Production image
FROM node:18 AS production
WORKDIR /app
COPY --from=frontend-build /app/build ./build
COPY --from=backend-build /app/server ./server
COPY --from=backend-build /app/node_modules ./node_modules
COPY package.json ./

# Serve static files and run backend
ENV NODE_ENV=production
EXPOSE 5000

# Serve React build from Express
CMD ["node", "server/server.js"]
