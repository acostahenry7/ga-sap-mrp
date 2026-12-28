# @sap/hana-client ships glibc native binaries -> use Debian slim, not Alpine
FROM node:22-slim

WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src

# Uploaded price files are written here; mount a persistent volume in Coolify
RUN mkdir -p /app/src/price-files && chown -R node:node /app
VOLUME ["/app/src/price-files"]

USER node
ENV GA_MRP_PORT=3001
EXPOSE 3001

CMD ["node", "src/index.js"]
