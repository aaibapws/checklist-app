# Use an official Node.js lightweight Alpine image for production
FROM node:18-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install production dependencies only
RUN npm install --omit=dev

# Copy the rest of the application code
COPY . .

# Create the data directory for the database.json volume mapping
RUN mkdir -p data

# Define the port the app runs on
EXPOSE 3000

# Start the Node.js server
CMD ["node", "server.js"]
