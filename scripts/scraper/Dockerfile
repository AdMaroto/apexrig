FROM mcr.microsoft.com/playwright:v1.49.1-jammy

WORKDIR /app

COPY package.json ./
RUN npm install --no-audit --no-fund

COPY scrape-images.mjs ./

CMD ["node", "scrape-images.mjs"]
