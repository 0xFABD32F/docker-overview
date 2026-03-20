#!/bin/sh

docker network create app-network

docker build -t backend-img ./backend
docker build -t nginx-img -f ./nginx/Dockerfile .
docker run -d --name mongo-container --network app-network -v mongo_data:/data/db mongo:7

docker run -d --name backend-container --network app-network --env-file .env -v ${PWD}/data:/data  backend-img

docker run -d --name nginx-container --network app-network -p 8080:80 nginx-img