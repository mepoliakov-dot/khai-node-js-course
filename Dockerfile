FROM nginx:alpine
WORKDIR /usr/share/nginx/html
RUN rm -f index.html 50x.html
COPY index.html ./
EXPOSE 80
