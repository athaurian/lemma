---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q450"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 37
question_label: "11.4 Exercise 37"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 588)"
rubric_files: []
has_diagram: false
---

## Problem

37. A Pythagorean Theorem in Three-Space: As in Figure 6, let $P$, $Q$, $R$, and $O$ be the vertices of a (right-angled) tetrahedron, and let $A$, $B$, $C$, and $D$ be the areas of the opposite faces, respectively. Show that $A^2 + B^2 + C^2 = D^2$.

## Hint

Place $O$ at the origin with $P(a,0,0)$, $Q(0,b,0)$, $R(0,0,c)$ and compute the four face areas.

## Solution

With $P(a,0,0)$, $Q(0,b,0)$, $R(0,0,c)$, the three faces at $O$ are right triangles with areas

$$A = \frac12 bc, \qquad B = \frac12 ca, \qquad C = \frac12 ab.$$

The face $PQR$ has area $D = \frac12\|\overrightarrow{PQ}\times\overrightarrow{PR}\|$, and from Exercise 35,

$$D = \frac12\sqrt{b^2c^2 + c^2a^2 + a^2b^2}.$$

Therefore

$$A^2 + B^2 + C^2 = \frac14(b^2c^2 + c^2a^2 + a^2b^2) = D^2.$$
