# D&D Swap — demo launcher
#
#   make starter        # install (if needed) + run the STARTER app (demo mode, no Uniswap)
#   make final          # install (if needed) + run the FINAL app (Trading API wired)
#   make install        # install deps for both
#   make build          # production build of both
#   make clean          # remove node_modules + dist from both
#
# Starter runs on http://localhost:5173, final on http://localhost:5174,
# so you can have both open side by side during the demo.

.PHONY: starter final install install-starter install-final build build-starter build-final clean help
.DEFAULT_GOAL := help

starter: install-starter ## Run the starter app (port 5173)
	cd starter && npm run dev -- --port 5173

final: install-final ## Run the final app (port 5174)
	cd final && npm run dev -- --port 5174

install: install-starter install-final ## Install deps for both apps

install-starter: starter/node_modules
install-final: final/node_modules

starter/node_modules: starter/package.json
	cd starter && npm install

final/node_modules: final/package.json
	cd final && npm install

build: build-starter build-final ## Production build of both apps

build-starter: install-starter
	cd starter && npm run build

build-final: install-final
	cd final && npm run build

clean: ## Remove node_modules and dist from both apps
	rm -rf starter/node_modules starter/dist final/node_modules final/dist

help:
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2}'
