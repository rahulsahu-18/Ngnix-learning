FROM node:22

WORKDIR /app

COPY server.js ./
COPY public ./public
COPY package.json ./
COPY .env ./
RUN npm install

EXPOSE 4000

CMD [ "node", "server.js" ]
