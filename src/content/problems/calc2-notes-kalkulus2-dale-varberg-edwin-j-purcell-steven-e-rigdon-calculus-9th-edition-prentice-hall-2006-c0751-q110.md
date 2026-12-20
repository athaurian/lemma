---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 17
question_label: "14.6 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the plane $ax + by + cz = d$, where $a$, $b$, $c$, and $d$ are all positive. Use Problem 15 to show that the volume of the tetrahedron cut from the first octant by this plane is $dD/\left(3\sqrt{a^2 + b^2 + c^2}\right)$, where $D$ is the area of that part of the plane in the first octant.

## Hint

On the slanted face, $\mathbf{F}\cdot\mathbf{n} = d/\sqrt{a^2+b^2+c^2}$, while the coordinate faces contribute nothing.

## Solution

Apply Problem 15 to the tetrahedron. On the three coordinate faces, at least one coordinate is zero, so $\mathbf{F} = \mathbf{r}$ is tangent to the face and $\mathbf{F}\cdot\mathbf{n} = 0$.

On the slanted face the unit normal is $\mathbf{n} = (a\mathbf{i} + b\mathbf{j} + c\mathbf{k})/\sqrt{a^2 + b^2 + c^2}$, and there $ax + by + cz = d$, so
$$\mathbf{F}\cdot\mathbf{n} = \frac{ax + by + cz}{\sqrt{a^2 + b^2 + c^2}} = \frac{d}{\sqrt{a^2 + b^2 + c^2}}.$$
Hence
$$\iint_{\partial S}\mathbf{F}\cdot\mathbf{n}\,dS = \frac{d}{\sqrt{a^2+b^2+c^2}}\cdot D,$$
and $V = \frac{1}{3}\cdot\dfrac{dD}{\sqrt{a^2+b^2+c^2}}$.
