# Deployment and launch

## Hosting platforms (all must use HTTPS)

- InfinityFree free hosting with the free subdomain `24b031869.freedev.app` (HTTPS). No hosting or domain was bought.
- GitHub (public repository, HTTPS) for source code and the release tag.
- Bolt.new (vibe-coding platform) for the first generated version.

## Public URL

https://24b031869.freedev.app

## Release tag

`v1.0` (created after the final commit; the full 40-character SHA is entered in the submission form).

## Launch date

First upload and test of the site: 2026-12-05. Final release date: (add the date when v1.0 is tagged).

## Screenshots

In `docs/evidence/`: `t02_ru_deployed.png`, `t04_kk_deployed.png`, `t05_en_deployed.png`, `t03_console_check_375.png`, `t09_menu_375.png`, `t10_keyboard_focus.png`, `t11_network.png`, `t12_language_saved.png`, `t13_performance.png`. Files starting with `local_` and `t01` were made on the local copy before upload.

## Checks on hosted site

- Language switching in kk, ru and en on the hosted site: T-02 to T-05.
- 375 px width without horizontal scrolling, all eight sections present and no images without alt: T-06 to T-08.
- Mobile menu, Education, contact and project links, Privacy in three languages, saved language after reload, keyboard focus, network requests, HTTPS and page load time: T-09 to T-18.
- Test with another person on a PC in Chrome: T-19.

## Hosting limitations

- Free plan on a shared subdomain; no custom domain.
- InfinityFree warns that a new domain can take up to 72 hours to become reachable everywhere because of DNS caching.
- The host adds a `?i=N` parameter to the page address after its browser check (visible in the address bar); the Network panel shows no extra scripts or ads from the host.
- Tested in Chrome and Yandex Browser on desktop only.
