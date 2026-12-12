FROM nginx:stable-alpine

COPY common/ /srv/common/
COPY birthday/ /srv/birthday/
COPY christmas/ /srv/christmas/
COPY easter/ /srv/easter/
COPY flower/ /srv/flower/
COPY sunflower/ /srv/sunflower/

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
