# Use official Node.js image
FROM node:18-slim
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install app dependencies
RUN npm install

# Copy app source
COPY . .

# Expose port and define command
EXPOSE 5002
CMD [ "npm", "start" ]