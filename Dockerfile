FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

COPY . . 

ENV DATABASE_URL="postgresql://postgres:mysecretpassword@localhost:5432/postgres"

RUN npx prisma7 generate 
RUN npm run build

CMD ["sh", "-c", "npx prisma7 migrate deploy && npm start"]
