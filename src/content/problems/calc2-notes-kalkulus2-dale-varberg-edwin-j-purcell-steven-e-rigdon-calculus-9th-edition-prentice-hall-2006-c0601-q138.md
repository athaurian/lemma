---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q138"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 1
question_label: "11.9 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q138.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 621 / book p. 612)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Make a table, like the one just before Example 4, that gives the relationships between cylindrical and spherical coordinates.

## Hint

Cylindrical coordinates are $(r,\theta,z)$ and spherical are $(\rho,\theta,\phi)$, where $\phi$ is measured from the positive $z$-axis.

## Solution

With $\theta$ common to both systems and $\phi$ measured from the positive $z$-axis:

| Cylindrical $(r,\theta,z)$ | Spherical $(\rho,\theta,\phi)$ |
| --- | --- |
| $r = \rho\sin\phi$ | $\rho = \sqrt{r^2+z^2}$ |
| $\theta = \theta$ | $\theta = \theta$ |
| $z = \rho\cos\phi$ | $\phi = \arccos\left(\dfrac{z}{\sqrt{r^2+z^2}}\right)$ |

And in Cartesian terms $x = r\cos\theta = \rho\sin\phi\cos\theta$, $y = r\sin\theta = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, with $\rho^2 = r^2+z^2 = x^2+y^2+z^2$.
