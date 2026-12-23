# Lightsail deployment

The production target is one Ubuntu 24.04 Lightsail instance in `eu-west-2`, running the Next.js standalone server behind Nginx.

## Server layout

- Application: `/srv/jp-mortgage/current`
- Build workspace: `/srv/jp-mortgage/build`
- Runtime environment: `/etc/jp-mortgage.env`, owned by `root:jp-mortgage` with mode `0640`
- Service: `/etc/systemd/system/jp-mortgage.service`
- Nginx site: `/etc/nginx/sites-available/jp-mortgage`

## First deployment

1. Run `deploy/lightsail/bootstrap.sh` as root.
2. Copy `deploy/lightsail/jp-mortgage.env.example` to `/etc/jp-mortgage.env`, add the real Bookings URL and least-privilege AWS credentials, then run `chown root:jp-mortgage /etc/jp-mortgage.env` and `chmod 640 /etc/jp-mortgage.env`.
3. Install `jp-mortgage.service` under `/etc/systemd/system/`.
4. Install `nginx-jp-mortgage.conf` as `/etc/nginx/sites-available/jp-mortgage`, enable it, remove the default site, and verify with `nginx -t`.
5. Upload the source without `.git`, `.env*`, `.next`, or `node_modules` and run `sudo deploy/lightsail/install-app.sh /path/to/source`.
6. Point the apex and `www` DNS records to the Lightsail static IP.
7. After DNS resolves, run `sudo certbot --nginx -d jpmortgagesolutions.uk -d www.jpmortgagesolutions.uk --redirect`.

## Verification

Run:

```bash
systemctl status jp-mortgage.service --no-pager
curl --fail http://127.0.0.1:3000/
curl --fail https://www.jpmortgagesolutions.uk/
journalctl -u jp-mortgage.service -n 100 --no-pager
```

Submit one non-sensitive contact enquiry only after SES domain verification, production access, and delivery credentials are complete.
