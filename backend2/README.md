For Linux

docker build -t nanipinninti:network-backend_2 .

docker run -p 5005:3000 \
  --name backend_2 \
  --network backend_network \
  nanipinninti:network-backend_2