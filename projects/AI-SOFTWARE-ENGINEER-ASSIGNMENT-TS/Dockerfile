# 1. Use a specific version for reproducibility
FROM node:18-alpine

# 2. Set environment variables
ENV NODE_ENV=development

WORKDIR /app

# 3. Copy package file FIRST for optimal caching
# Note: Assignment says do NOT commit lockfiles, so we only copy package.json
COPY package.json ./

# 4. Install dependencies (exactly as required)
RUN npm install

# 5. Copy the rest of the source code AFTER install
COPY . .

# 6. Use a non-root user for security
RUN chown -R node:node /app
USER node

# 7. Default command as per Task 1
CMD ["npm", "test"]