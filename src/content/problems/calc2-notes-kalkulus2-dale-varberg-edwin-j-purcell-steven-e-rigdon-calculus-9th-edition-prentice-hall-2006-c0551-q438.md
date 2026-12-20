---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q438"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 25
question_label: "11.4 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q438.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

25. Let $K$ be the parallelepiped determined by $\mathbf{u} = \langle 3, 2, 1\rangle$, $\mathbf{v} = \langle 1, 1, 2\rangle$, and $\mathbf{w} = \langle 1, 3, 3\rangle$.

(a) Find the volume of $K$. (b) Find the area of the face determined by $\mathbf{u}$ and $\mathbf{v}$. (c) Find the angle between $\mathbf{u}$ and the plane containing the face determined by $\mathbf{v}$ and $\mathbf{w}$.

## Hint

Use the scalar triple product for the volume, the cross-product norm for the area, and $\sin\phi = \frac{|\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})|}{\|\mathbf{u}\|\|\mathbf{v}\times\mathbf{w}\|}$ for the angle with the plane.

## Solution

(a) $\mathbf{v}\times\mathbf{w} = \langle -3, -1, 2\rangle$ and $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = -9 - 2 + 2 = -9$, so $V = 9$.

(b) $\mathbf{u}\times\mathbf{v} = \langle 3, -5, 1\rangle$, so the face area is $\sqrt{35}$.

(c) The angle $\phi$ between $\mathbf{u}$ and the plane of $\mathbf{v}$ and $\mathbf{w}$ satisfies

$$\sin\phi = \frac{9}{\|\mathbf{u}\|\,\|\mathbf{v}\times\mathbf{w}\|} = \frac{9}{\sqrt{14}\sqrt{14}} = \frac{9}{14},$$

so $\phi = \arcsin(9/14) \approx 40.0^\circ$.
