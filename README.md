# Task 406 – Root Dockerfile test

This repository is a minimal deployment test fixture with the Dockerfile at the repository root.

## Repository layout

```text
.
├── Dockerfile
├── package.json
├── server.js
└── README.md
```

## Expected test configuration

- Build method: Dockerfile
- Dockerfile path: `Dockerfile`
- Build context: repository root (`.`)
- Application port: `3000`
- Build/runtime marker: `TASK406_ROOT_DOCKERFILE`

Follow-up commit verification: `TASK406_ROOT_DOCKERFILE_TEST_COMMIT`

Second follow-up commit verification: `TASK406_ROOT_DOCKERFILE_TEST_COMMIT_2`

Third follow-up commit verification: `TASK406_ROOT_DOCKERFILE_TEST_COMMIT_3`

Fourth follow-up commit verification: `TASK406_ROOT_DOCKERFILE_TEST_COMMIT_4`

Fifth follow-up commit verification: `TASK406_ROOT_DOCKERFILE_TEST_COMMIT_5`
