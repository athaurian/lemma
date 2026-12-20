---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q412"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 86
question_label: "11.3 Exercise 86"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 583)"
rubric_files: []
has_diagram: false
---

## Problem

86. Let $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$, and $\mathbf{d}$ be the position vectors of the vertices of a tetrahedron. Show that the lines joining the vertices to the centroids of the opposite faces meet in a point $P$, and give a nice vector formula for it, thus generalizing Problem 85.

## Hint

The centroid of the face opposite $\mathbf{a}$ is $(\mathbf{b}+\mathbf{c}+\mathbf{d})/3$. Move three-quarters of the way from $\mathbf{a}$ toward it.

## Solution

The centroid of the face opposite $\mathbf{a}$ is $\mathbf{g}_a = (\mathbf{b}+\mathbf{c}+\mathbf{d})/3$. The point three-quarters of the way from $\mathbf{a}$ to $\mathbf{g}_a$ is

$$P = \mathbf{a} + \frac34(\mathbf{g}_a - \mathbf{a}) = \frac{\mathbf{a} + \mathbf{b} + \mathbf{c} + \mathbf{d}}{4}.$$

The same expression results starting from any vertex, so all four segments meet at

$$P = \frac{\mathbf{a} + \mathbf{b} + \mathbf{c} + \mathbf{d}}{4},$$

the centroid of the tetrahedron.
