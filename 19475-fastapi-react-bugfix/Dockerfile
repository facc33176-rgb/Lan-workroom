# One image with the task, the reference fix and the verifier.
#   docker build -t stockroom-task .
#   docker run --rm stockroom-task                     # full check: unfixed FAIL, fixes PASS, wrong fixes FAIL
#   docker run --rm stockroom-task bash verifier/run_verifier.sh workspace
#   docker run --rm -p 8000:8000 -p 5173:5173 stockroom-task bash workspace/start.sh
FROM node:20-bookworm-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 python3-venv python3-pip patch ca-certificates \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /task
COPY . .
# warm the verifier's python and npm caches so later runs are offline and fast
RUN TMPDIR=/tmp bash verifier/run_verifier.sh workspace --patch solution/fix.patch
CMD ["bash", "verifier/check_alternatives.sh"]
