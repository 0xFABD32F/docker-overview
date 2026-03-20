# multi-stage not needed, single image with node and nginx
FROM node:16-alpine

# install nginx
RUN apk add --no-cache nginx

# create application directory
WORKDIR /usr/src/app

# copy and install backend
COPY backend/package*.json ./
RUN npm install --production
COPY backend/ .

# copy nginx configuration
COPY nginx/default.conf /etc/nginx/http.d/default.conf
COPY frontend/index.html /usr/share/nginx/html/index.html

# copy startup script
COPY backend/start.sh /start.sh
RUN chmod +x /start.sh

# expose port 80 for nginx
EXPOSE 80

CMD ["/start.sh"]
