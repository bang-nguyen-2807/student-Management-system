#tạo môi trường nodejs alpine để build và chạy ứng dụng
FROM node:24.21.0-alpine AS builder
# tạo thư mục làm việc my-app trong container
WORKDIR /my-app 
# copy các file package.json và package-lock.json vào thư mục làm việc
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:24.21.0-alpine AS runner
WORKDIR /my-app

ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"

COPY --from=builder /my-app/package.json /my-app/package-lock.json ./
COPY --from=builder /my-app/.next ./.next
COPY --from=builder /my-app/public ./public
RUN npm ci --omit=dev

EXPOSE 3000
CMD ["npm", "run", "start"]