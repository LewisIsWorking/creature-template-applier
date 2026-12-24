# creature-template-applier

## 0.8.4

### Patch Changes

- [#34](https://github.com/LewisIsWorking/creature-template-applier/pull/34) [`41d643b`](https://github.com/LewisIsWorking/creature-template-applier/commit/41d643bbda815adbdda188185cf294e0153028c4) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Failure-proof the daily Foundry check: the releases page fetch now times out after 30 s instead of hanging the workflow.

- [#46](https://github.com/LewisIsWorking/creature-template-applier/pull/46) [`ebb56a0`](https://github.com/LewisIsWorking/creature-template-applier/commit/ebb56a0147cc904ee31f21596da04b1475f4cc13) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - CI now fails a pull request that changes the module without adding a changeset.

- [#45](https://github.com/LewisIsWorking/creature-template-applier/pull/45) [`1ceb5c4`](https://github.com/LewisIsWorking/creature-template-applier/commit/1ceb5c47be5e80064d3871b1dfc84498cca96de6) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Ghost and Shadow on a creature with no Speed now tell the GM to give it a fly Speed, instead of saying the template leaves it one.

- [#37](https://github.com/LewisIsWorking/creature-template-applier/pull/37) [`1014c37`](https://github.com/LewisIsWorking/creature-template-applier/commit/1014c3797e0e697b86b9d9a4d3e7c932b7314f09) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Add release-check guards for live-check exit status, workflow Node/install order, verify script order, template catalog integrity, and template clone/build isolation. Built template items now own their nested rule data so one application cannot mutate another.

- [#33](https://github.com/LewisIsWorking/creature-template-applier/pull/33) [`9672a8b`](https://github.com/LewisIsWorking/creature-template-applier/commit/9672a8ba04fb04bdda9d367d5e9bf5d204d3c71e) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - The foundryvtt.com publish step warns and skips when FOUNDRY_RELEASE_TOKEN is missing, instead of failing the release that already shipped.

- [#38](https://github.com/LewisIsWorking/creature-template-applier/pull/38) [`f086d71`](https://github.com/LewisIsWorking/creature-template-applier/commit/f086d710558c68566aa02a702aa8b98e20314fe7) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Expose `check:upstream` in package scripts and guard documented check-script and live-check exit surfaces so workflow commands cannot drift unnoticed.

- [#39](https://github.com/LewisIsWorking/creature-template-applier/pull/39) [`3112038`](https://github.com/LewisIsWorking/creature-template-applier/commit/3112038d4b3d4ba44496f0de80518dc482948456) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Guard docs/upstream.json baseline shape, README command docs, changeset config, upstream script wiring, and documented package scripts so release checks cannot drift unnoticed.

- [#45](https://github.com/LewisIsWorking/creature-template-applier/pull/45) [`1ceb5c4`](https://github.com/LewisIsWorking/creature-template-applier/commit/1ceb5c47be5e80064d3871b1dfc84498cca96de6) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - The Zombie by-hand step names the Compendium slowed condition, and the Apply dialog says when every template is already applied and how many template items a removal took off.

## 0.8.3

### Patch Changes

- [#29](https://github.com/LewisIsWorking/creature-template-applier/pull/29) [`8562d44`](https://github.com/LewisIsWorking/creature-template-applier/commit/8562d447c3c2c6403cae2e7105c8a320e0d4d7bf) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Docs: add a roadmap with a Tracker of the remaining work.

- Verified for Foundry 14.371.

## 0.8.2

### Patch Changes

- [#26](https://github.com/LewisIsWorking/creature-template-applier/pull/26) [`483830a`](https://github.com/LewisIsWorking/creature-template-applier/commit/483830a12836c34101407f2abc190f88d04dd153) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Starfinder 2e has no Amurrun, Iruxi, Kholo, Sakvroth, Tengu or Tripkee language, so those ancestry templates no longer add them there. The effect tells the GM to give the creature a language that fits.

## 0.8.1

### Patch Changes

- [#24](https://github.com/LewisIsWorking/creature-template-applier/pull/24) [`848bfdf`](https://github.com/LewisIsWorking/creature-template-applier/commit/848bfdf7882c103bfaf12404ebc5b7ef5e867ee9) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Hardlight now says Tethered needs a distance and gives the published range. Robotic now names the optional security robot abilities and what each does.

## 0.8.0

### Minor Changes

- [#21](https://github.com/LewisIsWorking/creature-template-applier/pull/21) [`4003ecf`](https://github.com/LewisIsWorking/creature-template-applier/commit/4003ecfce8b8911b7b1672414fb2d03bf3564ca4) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - The ten Starfinder Alien Core creature adjustments: Aerial, Environmental Adaptation, Hardlight, Interstellar, Magical, Marine, Nanite, Robotic, Sapient and Warped.

## 0.7.1

### Patch Changes

- Verified for Foundry 14.370.

## 0.7.0

### Minor Changes

- [#19](https://github.com/LewisIsWorking/creature-template-applier/pull/19) [`10642cb`](https://github.com/LewisIsWorking/creature-template-applier/commit/10642cbebce1d2c540ce9ce711bfd36d73a9e4ef) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Adds the NPC adjustments Corrupt, Guerrilla, Retired, Union Organizer and Secret Society Member, and the Broodpiercer parasite.

## 0.6.0

### Minor Changes

- [#16](https://github.com/LewisIsWorking/creature-template-applier/pull/16) [`cf1ebfe`](https://github.com/LewisIsWorking/creature-template-applier/commit/cf1ebfe52f3fb0b1989c75485b616228fcdf1b0f) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Add the four Dark Archive cryptids: Experimental, Mutant, Primeval and Rumored, with their optional abilities picked in the apply dialog.

## 0.5.0

### Minor Changes

- [#14](https://github.com/LewisIsWorking/creature-template-applier/pull/14) [`ce6eaf4`](https://github.com/LewisIsWorking/creature-template-applier/commit/ce6eaf4ccd9b6b86c5a3b0c215b142276ec08f85) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Add the six Howl of the Wild adaptations: Amphibious, Frostbound, Miniature, Sandbound, Twinned and Winged.

## 0.4.1

### Patch Changes

- [#12](https://github.com/LewisIsWorking/creature-template-applier/pull/12) [`156fdcc`](https://github.com/LewisIsWorking/creature-template-applier/commit/156fdcc21478b2e046ec2efb878b54873e2cb267) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Dwarf and Merfolk now change the land Speed: the rule set the computed total, which the system recalculates, instead of the base Speed.

## 0.4.0

### Minor Changes

- [#10](https://github.com/LewisIsWorking/creature-template-applier/pull/10) [`312973e`](https://github.com/LewisIsWorking/creature-template-applier/commit/312973ebf6e20c76674c901c2c3c670ae010738b) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Add the four mythic monster templates from War of Immortals: Mythic Ambusher, Brute, Caster and Striker, with the basic mythic abilities for the creature's level.

## 0.3.0

### Minor Changes

- [#8](https://github.com/LewisIsWorking/creature-template-applier/pull/8) [`ce5e458`](https://github.com/LewisIsWorking/creature-template-applier/commit/ce5e45863542d46a8ff0d6077a9bc3229d87d199) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Add the seventeen ancestry adjustments from NPC Core: Athamaru, Catfolk, Dwarf, Elf, Gnome, Goblin, Halfling, Hobgoblin, Kholo, Kobold, Leshy, Lizardfolk, Merfolk, Orc, Ratfolk, Tengu and Tripkee.

## 0.2.1

### Patch Changes

- [#6](https://github.com/LewisIsWorking/creature-template-applier/pull/6) [`9ab09ab`](https://github.com/LewisIsWorking/creature-template-applier/commit/9ab09abc5a0c8ef14e335a6b22fe75b39c89500b) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Wood's weakness to axes now applies: it used a type the system accepts for resistances only.

## 0.2.0

### Minor Changes

- [#4](https://github.com/LewisIsWorking/creature-template-applier/pull/4) [`8ab5d80`](https://github.com/LewisIsWorking/creature-template-applier/commit/8ab5d808150ad6e1020a1085970d40735fe5d748) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - The six elemental adjustments from Rage of Elements: Air, Earth, Fire, Metal, Water and Wood. Two templates that both change Hit Points now stack, each with its own modifier.

## 0.1.1

### Patch Changes

- [#2](https://github.com/LewisIsWorking/creature-template-applier/pull/2) [`c5cb3dd`](https://github.com/LewisIsWorking/creature-template-applier/commit/c5cb3dd51ba839b4d968cf9e51472f9157d04761) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - Zombie now really makes the creature slowed 1: the condition is granted by its compendium UUID, not by a copy's.

## 0.1.0

### Minor Changes

- [`9a18a39`](https://github.com/LewisIsWorking/creature-template-applier/commit/9a18a3926b51d9a228273eab4dcbfa0097b49bf6) Thanks [@LewisIsWorking](https://github.com/LewisIsWorking)! - First release: the nine undead adjustments from Book of the Dead (Undead, Ghost, Ghoul, Mummy, Shadow, Skeleton, Vampire, Wight, Zombie), applied from a Templates button on NPC sheets.
