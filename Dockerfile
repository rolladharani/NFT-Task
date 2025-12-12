FROM node:18-slim

WORKDIR /app

# copy package files
COPY package.json package-lock.json* ./

# install dependencies
RUN npm install --legacy-peer-deps --no-audit --prefer-offline --no-fund

# copy all project files
COPY . .

# compile contracts normally
RUN npx hardhat compile --show-stack-traces

# run tests
CMD ["npx", "hardhat", "test", "--show-stack-traces"]
