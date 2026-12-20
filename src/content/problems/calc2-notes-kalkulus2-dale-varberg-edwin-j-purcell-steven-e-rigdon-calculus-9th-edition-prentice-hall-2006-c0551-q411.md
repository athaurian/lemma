---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q411"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 85
question_label: "11.3 Exercise 85"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q411.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 583)"
rubric_files: []
has_diagram: false
---

## Problem

85. The medians of a triangle meet at a point $P$ (the centroid by Problem 30 of Section 5.6) that is two-thirds of the way from a vertex to the midpoint of the opposite edge. Show that $P$ is the head of the position vector $(\mathbf{a} + \mathbf{b} + \mathbf{c})/3$, where $\mathbf{a}$, $\mathbf{b}$, and $\mathbf{c}$ are the position vectors of the vertices, and use this to find $P$ if the vertices are $(2, 6, 5)$, $(4, -1, 2)$, and $(6, 1, 2)$.

## Hint

Compute the midpoint of the edge opposite $\mathbf{a}$ and move two-thirds of the way from $\mathbf{a}$.

## Solution

The midpoint of the edge opposite $\mathbf{a}$ is $(\mathbf{b}+\mathbf{c})/2$. The point two-thirds of the way from $\mathbf{a}$ is

$$P = \mathbf{a} + \frac23\left(\frac{\mathbf{b}+\mathbf{c}}{2} - \mathbf{a}\right) = \frac{\mathbf{a}+\mathbf{b}+\mathbf{c}}{3}.$$

The same formula results starting from any vertex, so the medians are concurrent there.

For the given vertices,

$$P = \frac{\langle 2,6,5\rangle + \langle 4,-1,2\rangle + \langle 6,1,2\rangle}{3} = \frac{\langle 12, 6, 9\rangle}{3} = \langle 4, 2, 3\rangle.$$