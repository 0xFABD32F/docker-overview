#!/bin/sh

# start nginx in the background
nginx

# start node backend in foreground so container keeps running
node /usr/src/app/server.js
