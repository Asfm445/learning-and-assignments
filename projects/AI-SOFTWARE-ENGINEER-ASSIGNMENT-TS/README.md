# AI Experts Assignment (JS/TS)

This assignment evaluates your ability to:

- set up a small JavaScript/TypeScript project to run reliably (locally + in Docker),
- pin dependencies for reproducible installs,
- write focused tests to reproduce a bug,
- implement a minimal, reviewable fix.

## Local development setup (no Docker)

To run and test the code entirely on your machine, perform the following steps:

1. **Install Node.js** (>=18) and npm if they are not already installed.
   ```sh
   node --version
   npm --version
   ```
2. **Install dependencies** from the project root:
   ```sh
   npm install
   ```
   This creates a `node_modules` directory and installs the pinned packages defined in `package.json`.

3. **Run tests** with Vitest:
   ```sh
   npm test
   ```

Everything runs locally; there is no need for Docker unless you want to verify a clean environment.

---

## What you will do

### 1) Dockerfile (required)

Create a `Dockerfile` so the project can run the test suite in a non-interactive, CI-style environment.

Requirements:

- Your Docker image must run the test suite by default using npm test.
- Ensure npm test works in a clean environment (Docker) without manual steps.
- The build must install dependencies from package.json using npm install.
- The image must run tests by default (use: `CMD ["npm", "test"]`).


#### Building and running with Docker

Once the `Dockerfile` is in place, you can verify behaviour in a clean container:

```sh
# build the image (execute from project root)
docker build -t ai-ts-tests .

# run the tests inside a disposable container
# the image’s default command already runs `npm test`
docker run --rm ai-ts-tests
```

The `--rm` flag ensures the container is removed after execution.  If the build completes and the tests succeed, the image meets the requirement.  No further setup or manual commands are needed inside the container.

### 2) Pin dependencies (required)

- Pin dependency versions in package.json (no ^ / ~; use exact x.y.z).
- Do not commit lockfiles (package-lock.json, yarn.lock, pnpm-lock.yaml).

### 3) README updates (required)

Update this README to include:

- how to run the tests locally,
- how to build and run tests with Docker.

### 4) Find + fix a bug (required)

There is a bug somewhere in this repository.

Your tasks:

- Identify the bug.
- Apply the smallest possible fix to make the tests pass.
- Keep the change minimal and reviewable (no refactors).

## Constraints

- Keep changes minimal and reviewable.
- Do not refactor unrelated code.
- Do not introduce extra tooling unless required.
- You may add tests and the smallest code change needed to fix the bug.

### 5) EXPLANATION.md (required)

Create `EXPLANATION.md` (max 250 words) containing:

- **What was the bug?**
- **Why did it happen?**
- **Why does your fix solve it?**
- **One realistic case / edge case your tests still don’t cover**

## Submission

- Submit a public GitHub repository URL containing your solution to the Google form link provided.
