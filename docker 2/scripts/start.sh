#!/bin/sh

docker network create app-network

docker run -d --name mongo-container --network app-network -v mongo_data:/data/db mongo:7

docker build -t my-fetcher .

docker run -d --name fetcher-container --network app-network -p 8080:80 --env-file keys.env --env-file config.env  my-fetcher