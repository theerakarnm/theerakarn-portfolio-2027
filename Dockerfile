# syntax=docker/dockerfile:1

# Build on the host arch: dist is static and arch-independent, and esbuild crashes under qemu emulation.
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app
# Copy manifests first so the npm ci layer is cached until dependencies change.
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Unprivileged port: the container listens on 8080, not 80.
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
