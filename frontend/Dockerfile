FROM node:18-alpine

# Create working directory
WORKDIR /app

# Copy only package.json first (for caching)
COPY package.json package-lock.json* ./

# Install dependencies (including Vite + React plugin)
RUN npm install --include=dev

# Copy the rest of the frontend code
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Start Vite in dev mode
CMD ["npm", "run", "dev"]
