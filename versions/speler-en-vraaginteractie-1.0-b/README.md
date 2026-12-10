# Speler- en vraaginteractie 1.0 · Party Gameshow

De afgeschermde build staat in `interface-test/` op deze branch en gebruikt dezelfde toegang als de eerder gedeelde volledige speellink. De volledige werkbron, vragenbanken en tests zitten in `source.enc`. Het [testrapport](rapport.md) beschrijft beide varianten en de bestanden.

Het bronarchief is een versleutelde tar.gz. Bewaar het toegangsfragment alleen in een plaatselijk sleutelbestand. Pak het archief op een privécomputer uit met Node.js en tar.

```sh
node pack-protected.cjs unpack /pad/naar/sleutelbestand source.enc werkbron.tar.gz
tar -xzf werkbron.tar.gz
```
