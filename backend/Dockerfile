# Stage 1: Build the Go binary
FROM golang:1.22-alpine AS builder

WORKDIR /app

# Download deps first for better layer caching.
COPY go.mod go.sum ./
RUN go mod download

# Build a static, stripped binary.
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o taskops-backend .

# Stage 2: Minimal runtime image
FROM alpine:3.20

WORKDIR /app

# Run as a non-root user.
RUN adduser -D -u 10001 app

COPY --from=builder --chown=10001:10001 /app/taskops-backend ./taskops-backend

USER 10001

EXPOSE 8080
ENTRYPOINT ["./taskops-backend"]
