# Home Library Service

## Prerequisites

- Git - [Download & Install Git](https://git-scm.com/downloads).
- Node.js - [Download & Install Node.js](https://nodejs.org/en/download/) and the npm package manager.
- Docker - [Download & Install Docker](https://www.docker.com/get-started).

## Downloading

```
git clone https://github.com/artemmironchik/nodejs2024Q1-service.git
```

## Change directory and branch

```
cd nodejs2024Q1-service
git checkout containerization-and-database
```

## Installing NPM modules

```
npm install
```

## Running application

Copy `.env.example` file to `.env` by running this command

```
cp .env.example .env
```

Run application

```
npm run docker:up
```

After starting the app on port (4000 as default) you can open
in your browser OpenAPI documentation by typing http://localhost:4000/api/.
For more information about OpenAPI/Swagger please visit https://swagger.io/.

### Docker Hub image repository

##### NodeJS API:

[home-library-api](https://hub.docker.com/repository/docker/artemmironchik/home-lib-app/general)

##### PostgreSQL DB:

[home-library-db](https://hub.docker.com/repository/docker/artemmironchik/home-lib-db/general)

## Testing

After application running open new terminal and enter:

To run all tests with authorization

```
npm run docker:test
```

or 

```
npm run test:auth
```

To test refresh token run

```
npm run docker:refresh
```

or 

```
npm run test:refresh
```

To run all tests without authorization

```
npm run test
```

To run only one of all test suites

```
npm run test -- <path to suite>
```

### Scan vulnerabilities

```
npm run docker:scout
```

### Log files

To see log files click on `app` container, then click on `files` and move to the `usr/src/app` folder. There you will see `app.log` and `error.log` files. 

### Auto-fix and format

```
npm run lint
```

```
npm run format
```

### Debugging in VSCode

Press <kbd>F5</kbd> to debug.

For more information, visit: https://code.visualstudio.com/docs/editor/debugging
