# Build stage
FROM node:20 AS build
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Serve with nginx
FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY --from=build /app/dist .   
# if you use CRA change to /app/build
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
