FROM node:alpine AS builder
WORKDIR /app/
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:alpine AS runner
ARG APP_PORT=3000
#ENV PORT=${APP_PORT}
ENV NODE_ENV=production
WORKDIR /app/
COPY --from=builder /app/package*.json /app/
COPY --from=builder /app/dist ./dist/
RUN npm ci --omit=dev
#EXPOSE ${PORT}
EXPOSE ${APP_PORT}
CMD ["node","dist/server.js"] 
