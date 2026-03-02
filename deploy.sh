#!/bin/bash

# ─────────────────────────────────────────────────────────────
#  IEP Navigator — One-Shot Deploy Script
#  Runs on your Mac/PC. Does everything except enter passwords.
# ─────────────────────────────────────────────────────────────

set -e  # stop on any error

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # no color

echo ""
echo "🌿 IEP Navigator Deploy Script"
echo "─────────────────────────────"
echo ""

# ── STEP 0: Check dependencies ────────────────────────────────
echo "Checking dependencies..."

if ! command -v git &> /dev/null; then
  echo -e "${RED}✗ git not found. Install from: https://git-scm.com${NC}"
  exit 1
fi

if ! command -v node &> /dev/null; then
  echo -e "${RED}✗ Node.js not found. Install from: https://nodejs.org${NC}"
  exit 1
fi

if ! command -v gh &> /dev/null; then
  echo -e "${YELLOW}GitHub CLI not found. Installing...${NC}"
  if [[ "$OSTYPE" == "darwin"* ]]; then
    if command -v brew &> /dev/null; then
      brew install gh
    else
      echo -e "${RED}✗ Install Homebrew first: https://brew.sh, then re-run this script.${NC}"
      exit 1
    fi
  else
    echo -e "${RED}✗ Install GitHub CLI from: https://cli.github.com then re-run.${NC}"
    exit 1
  fi
fi

echo -e "${GREEN}✓ All dependencies found${NC}"
echo ""

# ── STEP 1: GitHub login ──────────────────────────────────────
echo "Checking GitHub login..."
if ! gh auth status &> /dev/null; then
  echo -e "${YELLOW}You need to log into GitHub. A browser window will open.${NC}"
  echo "Choose: GitHub.com → Login with browser → Authorize"
  echo ""
  gh auth login --hostname github.com --web
fi
echo -e "${GREEN}✓ GitHub authenticated${NC}"
echo ""

# ── STEP 2: Create GitHub repo ────────────────────────────────
REPO_NAME="iep-navigator"
echo "Creating GitHub repository '$REPO_NAME'..."

# Init git if not already done
if [ ! -d ".git" ]; then
  git init
  git branch -M main
fi

# Configure git identity from gh
GH_USER=$(gh api user --jq '.login')
GH_EMAIL=$(gh api user/emails --jq '.[0].email' 2>/dev/null || echo "${GH_USER}@users.noreply.github.com")
git config user.name "$GH_USER"
git config user.email "$GH_EMAIL"

# Stage and commit if needed
if [ -n "$(git status --porcelain)" ]; then
  git add .
  git commit -m "Initial commit: IEP Navigator"
fi

# Create repo on GitHub (public so PTI partners can see it)
if gh repo view "${GH_USER}/${REPO_NAME}" &> /dev/null; then
  echo -e "${YELLOW}Repo already exists — pushing to it${NC}"
else
  gh repo create "$REPO_NAME" --public --description "Free IEP navigation tool for parents & caregivers — 11 languages" --source=. --remote=origin
fi

# Set remote and push
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/${GH_USER}/${REPO_NAME}.git"
git push -u origin main --force
echo -e "${GREEN}✓ Code pushed to github.com/${GH_USER}/${REPO_NAME}${NC}"
echo ""

# ── STEP 3: Prompt for Anthropic API key ─────────────────────
echo "────────────────────────────────────────"
echo -e "${YELLOW}You need your Anthropic API key.${NC}"
echo "Get it at: https://console.anthropic.com → API Keys → Create Key"
echo "It starts with: sk-ant-..."
echo ""
read -rsp "Paste your Anthropic API key here (hidden): " ANTHROPIC_KEY
echo ""

if [ -z "$ANTHROPIC_KEY" ]; then
  echo -e "${RED}✗ No API key entered. You can add it manually in Vercel later.${NC}"
  ANTHROPIC_KEY="REPLACE_WITH_YOUR_KEY"
fi
echo -e "${GREEN}✓ API key captured${NC}"
echo ""

# ── STEP 4: Install Vercel CLI and deploy ────────────────────
echo "Installing Vercel CLI..."
npm install -g vercel --silent 2>/dev/null || npx vercel --version &>/dev/null

echo ""
echo "────────────────────────────────────────"
echo -e "${YELLOW}Deploying to Vercel...${NC}"
echo "A browser window will open — log in with GitHub."
echo "When asked to 'Set up and deploy', say YES to defaults."
echo "────────────────────────────────────────"
echo ""

# Deploy with env var
vercel --yes \
  --env ANTHROPIC_API_KEY="$ANTHROPIC_KEY" \
  --build-env ANTHROPIC_API_KEY="$ANTHROPIC_KEY"

# Get the deployment URL
DEPLOY_URL=$(vercel ls --json 2>/dev/null | python3 -c "import sys,json; data=json.load(sys.stdin); print(data[0]['url'])" 2>/dev/null || echo "")

echo ""
echo "────────────────────────────────────────"
echo -e "${GREEN}🌿 IEP Navigator is LIVE!${NC}"
echo ""
if [ -n "$DEPLOY_URL" ]; then
  echo "   URL: https://${DEPLOY_URL}"
fi
echo "   GitHub: https://github.com/${GH_USER}/${REPO_NAME}"
echo ""
echo "Next steps:"
echo "  1. Visit your Vercel dashboard to set a custom domain"
echo "  2. Share the link with PTI contacts and parent groups"
echo "  3. Reply 'done' to Claude to continue building"
echo "────────────────────────────────────────"
echo ""
