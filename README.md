# Ricky-I2P Pages

Source code for my personal profile website, published to GitHub, GitLab, and Codeberg Pages.

## Hosting

| Platform | Repository | Live site | Publishing method |
|---|---|---|---|
| GitHub | [`ricky-i2p/ricky-i2p.github.io`](https://github.com/ricky-i2p/ricky-i2p.github.io) | [ricky-i2p.github.io](https://ricky-i2p.github.io) | Served from the root of the default branch |
| GitLab | [`ricky-i2p/ricky-i2p.gitlab.io`](https://gitlab.com/ricky-i2p/ricky-i2p.gitlab.io) | [ricky-i2p.gitlab.io](https://ricky-i2p.gitlab.io) | Built by `.gitlab-ci.yml` into `public/` |
| Codeberg | [`ricky-i2p/pages`](https://codeberg.org/ricky-i2p/pages) | [ricky-i2p.codeberg.page](https://ricky-i2p.codeberg.page) | Served from the `pages` branch |

## Repository Structure

- **Root (`/`):** Website source, including `index.html`, `donate.html`, `privacy.html`, `terms.html`, and the `css/`, `js/`, and `img/` folders.
- **`pages` branch:** Built site used by Codeberg Pages.
- **`.gitlab-ci.yml`:** GitLab Pages job that copies the site into `public/`, excluding Markdown and YAML files.

## Source Code

### Mirrors

- [Community (I2P)](http://git.i2p/ricky/pages)
- [Forgejo (I2P)](http://git.ricky.i2p/repository/pages)
- [Forgejo (Tor)](http://4jup7jtpu6qrdz6zgtqtrfv5ssu4xr4mfdimu47e3jem4b6f7gwevhid.onion/repository/pages)

### Downloads (v1.0)

- [Eepsite (I2P)](http://ricky.i2p/static/source-code/pages/v1.0/v1.0.zip)
- [Onion (Tor)](http://icomll4qghr66chpjps33hulawban5n7c7b4mmsz52stbscya7nhjoid.onion/static/source-code/pages/v1.0/v1.0.zip)

> I2P links require an I2P router, and Tor links require Tor Browser or another compatible browser.


## License

See the [`LICENSE`](LICENSE.md) file in this repository.
