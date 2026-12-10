FROM node:26-alpine

WORKDIR /app

COPY package*.jsn ./

COPY src ./src

EXPOSE 3000

CMD ["node" , "src/app.js"]

