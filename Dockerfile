FROM node:20-alpine

# App directory inside container
WORKDIR /app

# Install dependencies first (better caching)
COPY package.json package-lock.json ./
RUN npm install

# Copy rest of the app
COPY . .

# Build Next.js app
RUN npm run build

# Next.js runs on 3000
EXPOSE 3000

# Start production server
CMD ["npm", "run", "start"]
