---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 6
question_label: "11.3 Exercise 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 581)"
rubric_files: []
has_diagram: false
---

## Problem

6. Let $\mathbf{a} = \langle \sqrt2, \sqrt2, 0\rangle$, $\mathbf{b} = \langle 1, -1, 1\rangle$, and $\mathbf{c} = \langle -2, 2, 1\rangle$. Find each of the following:

(a) $\mathbf{a}\cdot\mathbf{c}$ (b) $(\mathbf{a} - \mathbf{c})\cdot\mathbf{b}$ (c) $\mathbf{a}/\|\mathbf{a}\|$ (d) $(\mathbf{b} - \mathbf{c})\cdot\mathbf{a}$ (e) $\dfrac{\mathbf{b}\cdot\mathbf{c}}{\|\mathbf{b}\|\|\mathbf{c}\|}$ (f) $\mathbf{a}\cdot\mathbf{a} - \|\mathbf{a}\|^2$

## Hint

Operate componentwise.

## Solution

(a) $-2\sqrt2 + 2\sqrt2 + 0 = 0$.

(b) $\mathbf{a} - \mathbf{c} = \langle \sqrt2 + 2, \sqrt2 - 2, -1\rangle$, so the dot product with $\mathbf{b}$ is $(\sqrt2 + 2) - (\sqrt2 - 2) - 1 = 3$.

(c) $\|\mathbf{a}\| = 2$, so $\mathbf{a}/\|\mathbf{a}\| = \langle 1/\sqrt2, 1/\sqrt2, 0\rangle$.

(d) $\mathbf{b} - \mathbf{c} = \langle 3, -3, 0\rangle$, so the dot product with $\mathbf{a}$ is $3\sqrt2 - 3\sqrt2 = 0$.

(e) $\mathbf{b}\cdot\mathbf{c} = -3$, $\|\mathbf{b}\| = \sqrt3$, $\|\mathbf{c}\| = 3$, so the value is $-\dfrac{\sqrt3}{3}$.

(f) $4 - 4 = 0$.