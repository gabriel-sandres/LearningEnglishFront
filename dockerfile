FROM node:22.14.0

WORKDIR /usr/src/frontend

COPY package*.json ./
RUN npm install
RUN npm install bootstrap @popperjs/core
RUN npx ng serve

COPY . .

EXPOSE 4200

CMD ["npm", "start", "--", "--host", "0.0.0.0"]
