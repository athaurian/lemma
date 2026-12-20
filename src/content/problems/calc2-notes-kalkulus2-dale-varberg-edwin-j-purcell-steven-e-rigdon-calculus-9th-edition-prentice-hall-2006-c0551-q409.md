---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q409"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 83
question_label: "11.3 Exercise 83"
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

83. Let $\mathbf{a} = \langle a_1, a_2, a_3\rangle$ and $\mathbf{b} = \langle b_1, b_2, b_3\rangle$ be fixed vectors. Show that $(\mathbf{x} - \mathbf{a})\cdot(\mathbf{x} - \mathbf{b}) = 0$ is the equation of a sphere, and find its center and radius.

## Hint

Use $\mathbf{x}\cdot\mathbf{x} = \|\mathbf{x}\|^2$ and complete the square.

## Solution

Expand:

$$\|\mathbf{x}\|^2 - \mathbf{x}\cdot(\mathbf{a}+\mathbf{b}) + \mathbf{a}\cdot\mathbf{b} = 0.$$

Completing the square,

$$\left\|\mathbf{x} - \frac{\mathbf{a}+\mathbf{b}}{2}\right\|^2 = \frac{\|\mathbf{a}-\mathbf{b}\|^2}{4}.$$

So the graph is the sphere with center

$$\frac{\mathbf{a}+\mathbf{b}}{2}$$

and radius

$$\frac{\|\mathbf{a}-\mathbf{b}\|}{2}.$$

(It is the sphere with diameter $AB$.)
