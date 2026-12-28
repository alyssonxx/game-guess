# BlocoFogo Competitivo 1x1 — servidor Node puro, sem dependências.
FROM node:20-alpine

WORKDIR /app

# Sem "npm install": o servidor usa só módulos nativos do Node.
COPY package.json server.js bfcomp-shared-v1.js ./

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

USER node

CMD ["node", "server.js"]
