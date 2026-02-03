FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# 🔧 ajustes para evitar timeouts
RUN npm config set registry https://registry.npmjs.org/ \
  && npm config set fetch-retries 5 \
  && npm config set fetch-retry-factor 2 \
  && npm config set fetch-retry-mintimeout 20000 \
  && npm config set fetch-retry-maxtimeout 120000 \
  && npm install

COPY . .

EXPOSE 3001

CMD ["node", "index.js"]
