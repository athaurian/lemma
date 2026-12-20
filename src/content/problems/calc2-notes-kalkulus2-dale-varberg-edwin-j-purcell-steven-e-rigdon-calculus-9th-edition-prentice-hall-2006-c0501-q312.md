---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q312"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 68
question_label: "10.2 Exercise 68"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q312.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Sound travels at $u$ feet per second and a rifle bullet at $v > u$ feet per second. The sound of the firing of a rifle and the impact of the bullet hitting the target were heard simultaneously. If the rifle was at $A(-c, 0)$, the target was at $B(c, 0)$, and the listener was at $P(x, y)$, find the equation of the curve on which $P$ lies (in terms of $u$, $v$, and $c$).

## Hint

The bullet covers $2c$ feet at speed $v$, then the impact sound travels $|PB|$ at speed $u$. The firing sound travels $|PA|$ at speed $u$. Set the two total times equal.

## Solution

Time for the firing sound to reach $P$: $\frac{|PA|}{u}$.

Time for the bullet to reach the target plus the impact sound to reach $P$: $\frac{2c}{v} + \frac{|PB|}{u}$.

Since the two were heard simultaneously,

$$\frac{|PA|}{u} = \frac{2c}{v} + \frac{|PB|}{u} \implies |PA| - |PB| = \frac{2cu}{v}.$$

This is a constant difference of distances to the foci $A(-c,0)$ and $B(c,0)$, so $P$ lies on a hyperbola. With $2a = \frac{2cu}{v}$,

$$a = \frac{cu}{v}, \qquad b^2 = c^2 - a^2 = c^2\left(1 - \frac{u^2}{v^2}\right) = \frac{c^2(v^2 - u^2)}{v^2}.$$

Because $|PA| > |PB|$, $P$ lies on the right branch ($x > 0$):

$$\frac{v^2x^2}{c^2u^2} - \frac{v^2y^2}{c^2(v^2 - u^2)} = 1, \qquad x > 0.$$
