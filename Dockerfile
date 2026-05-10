# Dockerfile cho Next.js + Node 20
FROM node:20-bullseye

WORKDIR /app

# Copy package.json & package-lock.json
COPY package.json package-lock.json ./

# Cài tất cả dependencies (dev + prod) để build
RUN npm install

# Copy toàn bộ source code
COPY . .

ENV NEXT_PUBLIC_CMS_API=https://cmsapi.ghtm.com.vn/v1
ENV NEXT_PUBLIC_SSO_API=https://ssoapi.ghtm.com.vn/v1

# Build Next.js app
RUN npm run build

# Xóa devDependencies để giảm dung lượng final image
RUN npm prune --production

# Expose port
EXPOSE 3000

# Start app
CMD ["npm", "start"]