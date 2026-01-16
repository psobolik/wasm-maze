The app uses `webpack` to bundle the JavaScript and CSS files for distribution.
Webpack is configured to put bundled files in `dist` folder.

## Development
### Build the Rust code (from the `www` folder)
```shell
> pnpm build
```
### Run the front end without bundling it (from the `www` folder)
```shell
> pnpm start
```
The app is served at the following URLs:
- Loopback: 
  - [http://localhost:8080/](http://localhost:8080/) (IPv4)
  - [http://[::1]:8080/](http://[::1]:8080/) (IPv6)
- On Your Network: 
  - [http://192.168.1.12:8080/](http://192.168.1.12:8080/) (IPv4)
  - [http://[fd22:822e:747c:7b42:9f09:3595:1729:40a1]:8080/](http://[fd22:822e:747c:7b42:9f09:3595:1729:40a1]:8080/) (IPv6)

## Distribution
### Build the Rust code (from the `www` folder)
```shell
> pnpm build
```
### Bundle the front end for distribution (from the `www` folder)
```shell
> pnpm bundle
```
### Copy the files to the server
```
$ sudo mkdir /var/www/html/web-maze # first time
$ sudo rm -r /var/www/html/web-maze/* # subsequent updates
$ sudo cp -r dist/* /var/www/html/web-maze
```