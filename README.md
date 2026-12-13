# Amer Karim — Unit Cell and Packing Fraction (الخلية الأولية ومعامل التراص)

An Arabic solid-state page: the density of a crystal from its unit cell, the radius of the atom from the cell edge, and the packing fraction of the three cubic lattices. Alloy Composition covers mixtures of metals by mass; the crystal cell itself was the gap.

Live page: https://amerkarimhm.github.io/Amer-Karim-Unit-Cell-and-Packing/

## What it does

**Card 1 — density from the cell.** With z atoms in the cell, edge a and molar mass M,

    ρ = z M / (N_A a³)

The page reports the density, the number of atoms in the cell and the volume of the cell. The default face-centred copper, 361 pm and 63.55 g/mol, gives z = 4, a cell volume of 4.705 × 10⁻²⁹ m³ and 8972 kg/m³, which is copper's real density to within a few parts in a thousand.

**Card 2 — the radius of the atom.** The atoms touch along a different direction in each lattice:

    simple cubic  r = a / 2
    body-centred  r = √3 a / 4
    face-centred  r = √2 a / 4

The page reports the radius and the ratio r/a. Face-centred copper at 361 pm gives 127.63 pm, which is copper's atomic radius.

**Card 3 — the packing fraction.** The fraction of the cell that the atoms fill depends only on the lattice type:

    simple cubic  π/6 = 52.36 %
    body-centred  √3 π/8 = 68.02 %
    face-centred  √2 π/6 = 74.05 %

The page reports the fraction, the percentage and the number of atoms per cell, and the edge length does not enter at all.

## Refusals (all in Arabic)

- A lattice type other than SC, BCC or FCC, including an empty one.
- A cell edge or a molar mass of zero or less.
- Anything that is not a number.

## Limits

- The three cubic lattices only. Hexagonal close packing has the same 74.05 % as the face-centred cube but a different cell, and the page does not offer it.
- The atoms are hard spheres touching along the closest direction. A real crystal has thermal vibration, defects, and often more than one element in the cell.
- The density comes out in kg/m³. A student used to g/cm³ should divide by 1000.
- The page does not compute the atomic packing from a measured density in the other direction, and it does not handle a cell with a basis of two different atoms, such as caesium chloride or diamond.
- No coordination number, no interstitial sites and no ionic radius ratio: those are separate questions the page does not answer.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.