# Etapa 1: build da aplicação
FROM node:20-alpine AS builder

WORKDIR /app


COPY package*.json ./
RUN npm install


COPY .env.local .env.local

COPY . .


RUN npm run build

WORKDIR /app

COPY --from=builder /app ./

EXPOSE 3000
CMD ["npm", "run", "start"]
