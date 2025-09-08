FROM node:22.14.0

WORKDIR /usr/src/frontend

COPY package*.json ./
RUN npm install
#RUN npx ng serve

COPY . .

EXPOSE 4200

CMD ["npm", "start", "--", "--host", "0.0.0.0"]
