FROM oven/bun:1
WORKDIR /app
COPY package.json ./
RUN bun install --production
COPY source.b64 ./source.b64
RUN mkdir -p src && base64 -d source.b64 > src/index.ts && rm source.b64
ENV PORT=8080
EXPOSE 8080
CMD ["bun", "run", "src/index.ts"]
