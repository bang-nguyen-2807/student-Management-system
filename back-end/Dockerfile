FROM node:24.21.0-alpine AS builder
WORKDIR /back-end
COPY package.json package-lock.json ./
RUN npm ci
COPY . . 
RUN npm run build
FROM node:24.21.0-alpine AS runner
WORKDIR /back-end

ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"
COPY --from=builder /back-end/package.json /back-end/package-lock.json ./
COPY --from=builder /back-end/dist ./dist
RUN npm ci --omit=dev
EXPOSE 5000
CMD ["npm", "run", "start"]