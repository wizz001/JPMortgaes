#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Usage: sudo ./install-app.sh /path/to/source"
  exit 2
fi

source_dir="$(readlink -f "$1")"
install_root=/srv/jp-mortgage
build_dir="$install_root/build"
current_dir="$install_root/current"

if [ ! -f "$source_dir/package-lock.json" ] || [ ! -f "$source_dir/next.config.ts" ]; then
  echo "The source directory does not look like the JP Mortgage application."
  exit 2
fi

if [ ! -f /etc/jp-mortgage.env ]; then
  echo "/etc/jp-mortgage.env must be configured before deployment."
  exit 2
fi

rm -rf "$build_dir"
install -d -o jp-mortgage -g jp-mortgage -m 0750 "$build_dir"
rsync -a --delete \
  --exclude '.env*' \
  --exclude '.git' \
  --exclude '.next' \
  --exclude 'node_modules' \
  "$source_dir/" "$build_dir/"
chown -R jp-mortgage:jp-mortgage "$build_dir"

sudo -u jp-mortgage bash -c "set -a; source /etc/jp-mortgage.env; set +a; cd '$build_dir'; npm ci --include=dev; npm run check"
sudo -u jp-mortgage install -d "$build_dir/.next/standalone/public" "$build_dir/.next/standalone/.next"
sudo -u jp-mortgage rsync -a "$build_dir/public/" "$build_dir/.next/standalone/public/"
sudo -u jp-mortgage rsync -a "$build_dir/.next/static/" "$build_dir/.next/standalone/.next/static/"

systemctl stop jp-mortgage.service 2>/dev/null || true
rm -rf "$current_dir"
mv "$build_dir/.next/standalone" "$current_dir"
chown -R jp-mortgage:jp-mortgage "$current_dir"
systemctl daemon-reload
systemctl enable jp-mortgage.service
systemctl restart jp-mortgage.service
