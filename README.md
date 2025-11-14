Installing MySQL using Docker

# Pull the MySQL image from Docker Hub
docker pull mysql:8.0

# Run the MySQL container
docker run --name mysql-container \
  -e MYSQL_ROOT_PASSWORD=nani \
  -e MYSQL_DATABASE=users \
  -e MYSQL_USER=nani \
  -e MYSQL_PASSWORD=nani \
  -p 3306:3306 \
  -v mysql:/var/lib/mysql \
  -d mysql:8.0


# Connecting to SQL through Terminal

docker exec -it mysql-container mysql -u root -p  
