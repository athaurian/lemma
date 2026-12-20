---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q442"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 29
question_label: "11.4 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

29. The volume of a tetrahedron is known to be $\frac{1}{3}(\text{area of base})(\text{height})$. From this show that the volume of the tetrahedron with edges $\mathbf{a}$, $\mathbf{b}$, and $\mathbf{c}$ is $\frac{1}{6}|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|$.

## Hint

The parallelepiped with the same edges has volume $|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|$, and the tetrahedron is one sixth of it.

## Solution

Take the parallelogram spanned by $\mathbf{b}$ and $\mathbf{c}$ as the base. Its area is $\|\mathbf{b}\times\mathbf{c}\|$. The height $h$ of the tetrahedron above this base is the component of $\mathbf{a}$ perpendicular to the base, so

$$V_{\text{parallelepiped}} = \|\mathbf{b}\times\mathbf{c}\|\,h = |\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|.$$

The tetrahedron has one third of the height times the triangular base, which is half the parallelogram:

$$V = \frac13\cdot\frac12\|\mathbf{b}\times\mathbf{c}\|\cdot h = \frac16|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|.$$
