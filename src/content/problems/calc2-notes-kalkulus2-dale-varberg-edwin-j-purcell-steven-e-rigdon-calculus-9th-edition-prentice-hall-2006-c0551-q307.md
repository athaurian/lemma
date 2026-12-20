---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q307"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 17
question_label: "11.2 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

17. In Figure 18, forces $\mathbf{u}$ and $\mathbf{v}$ each have magnitude $50$ pounds. Find the magnitude and direction of the force $\mathbf{w}$ needed to counterbalance $\mathbf{u}$ and $\mathbf{v}$.

## Hint

$\mathbf{w} = -(\mathbf{u} + \mathbf{v})$. Resolve $\mathbf{u}$ and $\mathbf{v}$ into north and east components.

## Solution

Take east as positive $x$ and north as positive $y$. From Figure 18, $\mathbf{u}$ points $30^\circ$ west of north and $\mathbf{v}$ points $45^\circ$ east of north:

$$\mathbf{u} = 50\langle -\sin 30^\circ, \cos 30^\circ\rangle = \langle -25, 25\sqrt3\rangle, \qquad \mathbf{v} = 50\langle \sin 45^\circ, \cos 45^\circ\rangle = \langle 25\sqrt2, 25\sqrt2\rangle.$$

Thus $\mathbf{u} + \mathbf{v} = \langle 25(\sqrt2 - 1),\, 25(\sqrt3 + \sqrt2)\rangle \approx \langle 10.36,\, 78.66\rangle$, with magnitude

$$\|\mathbf{u} + \mathbf{v}\| = 25\sqrt{8 - 2\sqrt2 + 2\sqrt6} \approx 79.3 \text{ pounds}.$$

The counterbalancing force is $\mathbf{w} = -(\mathbf{u}+\mathbf{v})$, of magnitude about $79.3$ pounds, pointing south and $7.5^\circ$ west of south (since $\arctan(10.36/78.66) \approx 7.5^\circ$).
