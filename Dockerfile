FROM node:20-alpine as builder

COPY package.json package-lock.json ./

RUN npm install && mkdir /telegram_app && mv ./node_modules /telegram_app

WORKDIR /telegram_app

COPY . .

RUN npm run build

FROM nginx
COPY --from=builder /telegram_app/dist /usr/share/nginx/html

RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d

EXPOSE 80

USER root

CMD ["nginx", "-g", "daemon off;"]

