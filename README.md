## Node v20.18.1

1) Start Docker containers
    ```bash 
    docker-compose up -d
    ```
2) Run migrations
    ```bash 
    cd ./products-service
    npm run migrate:up
    ```
3) Run tests in the `products-service` directory
    ```bash 
    cd ./products-service
    npm run test
    ```
4) [Swagger documentation](http://localhost:3000/docs)<br>
   > You can use this documentation to explore and test the API.
5) [Metrics](http://localhost:9090)
   > You can use one of the following queries: `created_products_total` or `deleted_products_total`.
6) Stop Docker containers when finished
    ```bash 
    docker-compose down
    ```
7) > All information about the process can be found in the Docker logs.
