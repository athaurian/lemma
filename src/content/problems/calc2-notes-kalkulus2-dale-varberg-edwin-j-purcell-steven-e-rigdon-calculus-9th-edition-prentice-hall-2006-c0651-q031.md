---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q031"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 31
question_label: "12.5 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

Figure 6 shows the contour map for a hill 60 feet high, which we assume has equation $z=f(x,y)$.
(a) A raindrop landing on the hill above point $A$ will reach the $xy$-plane at $A'$ by following the path of steepest descent from $A$. Draw this path and use it to estimate $A'$.
(b) Do the same for point $B$.
(c) Estimate $f_x$ at $C$, $f_y$ at $D$, and $D_{\mathbf{u}}f$ at $E$, where $\mathbf{u}=(\mathbf{i}+\mathbf{j})/\sqrt{2}$.

## Hint

Steepest descent follows the curves perpendicular to the contour lines, crossing them at right angles toward smaller labels. Partial derivatives are read as $\Delta z$ over a contour-to-contour distance, with the sign from whether $z$ increases in that direction.

## Solution

The contours are labeled $0,10,20,30$ outward from the summit, with a contour interval of $10$ feet.

(a) From $A$, draw the curve perpendicular to the contours that runs downhill (toward smaller labels), bending around the west flank of the hill. It crosses $30,20,10,0$ and reaches the foot of the hill on the lower-left. Following the perpendiculars, $A'$ is estimated at about $A'\approx(25,10)$.

(b) From $B$, the mirror-image path runs down the east flank, crossing $30,20,10,0$ and reaching the foot of the hill at about $B'\approx(265,15)$.

(c) The scale is roughly 50 units per axis tick.
- At $C$ the contours run nearly vertical and are spaced about $30$ units apart in $x$ for a $10$-foot rise: moving east away from the summit decreases $z$, so $f_x(C)\approx -\frac{10}{30}\approx -0.3$ feet per foot.
- At $D$ the contours cross the $y$-axis and $z$ increases northward toward the summit: $f_y(D)\approx +\frac{10}{35}\approx 0.3$ feet per foot.
- At $E$ the contours run nearly horizontal, about $20$ units apart, and moving in the direction $\mathbf{u}=(\mathbf{i}+\mathbf{j})/\sqrt{2}$ climbs toward the summit, so $D_{\mathbf{u}}f(E)\approx \frac{10}{20}\approx 0.5$ feet per foot.

These values are approximate readings from the contour map, as the problem requests.
