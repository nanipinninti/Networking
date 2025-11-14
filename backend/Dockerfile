FROM node

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3001

# Netwokring between Container and Host

ENV DB_URL=host.docker.internal

ENV BACKEND_URL_2=http://network-backend_2:3000

CMD ["npm", "start"]
