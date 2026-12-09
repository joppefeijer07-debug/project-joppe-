# Lobby en Rad 18+ 2.0

De afgeschermde kandidaatbuild staat in `interface-test/` op deze branch en gebruikt dezelfde toegang als de eerder gedeelde volledige speellink. De actieve GitHub Pages-branch blijft afzonderlijk beheerd.

`source.enc` is een versleutelde tar.gz met de projectbron, vragenbanken, tests en bouwscripts. De sleutel is het fragment van de bestaande volledige speellink. Bewaar dit alleen in een lokaal sleutelbestand.

Gebruik met Node.js op een privécomputer:

```sh
node pack-protected.cjs unpack /pad/naar/sleutelbestand source.enc werkbron.tar.gz
tar -xzf werkbron.tar.gz
```

Het archief bevat de map `mijn-eigenspel` en het bronbestand `kaarten-18plus.json`. Het rapport en de buildinstructies staan onder `mijn-eigenspel/docs/`.
