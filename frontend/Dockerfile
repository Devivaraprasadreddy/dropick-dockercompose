FROM node:18

WORKDIR /app

# Copy package.json and install dependencies first (cache layer)
COPY package*.json ./
RUN npm install

# Copy rest of frontend code
COPY . .

EXPOSE 3000
CMD ["npm", "start"]
