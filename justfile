set default-list := true

# Build the Rust code, start a server and open the app
run:
    just www/start

# Build the Rust code, bundle it into `www/dist`
build:
    just www/bundle

# Remove Cargo and other artifacts
clean:
    cargo clean
    rm -r pkg
    rm -r www/dist
