FROM node:22-alpine AS assets
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM golang:1.27-alpine AS binary
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
COPY --from=assets /src/public/build public/build
RUN CGO_ENABLED=0 go build -o /app .

FROM alpine:3.22
RUN apk add --no-cache ca-certificates
WORKDIR /srv
COPY --from=binary /app ./app
COPY --from=binary /src/public ./public
COPY --from=binary /src/storage ./storage
ENV APP_ENV=production APP_DEBUG=false SERVER_HOST=0.0.0.0 SERVER_PORT=8000
EXPOSE 8000
CMD ["sh", "-c", "./app migrate --force && ./app db:seed --force && exec ./app"]
