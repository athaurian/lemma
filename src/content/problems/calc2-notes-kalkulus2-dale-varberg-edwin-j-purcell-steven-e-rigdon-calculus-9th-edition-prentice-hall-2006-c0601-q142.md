---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q142"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 5
question_label: "11.9 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q142.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 621 / book p. 612)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Change the following from Cartesian to spherical coordinates.

(a) $(2,-2\sqrt{3},4)$

(b) $(-\sqrt{2},\sqrt{2},2\sqrt{3})$

## Hint

$\rho = \sqrt{x^2+y^2+z^2}$, $\theta = \operatorname{atan2}(y,x)$, $\phi = \arccos(z/\rho)$.

## Solution

(a) $\rho = \sqrt{4+12+16} = 4\sqrt{2}$, $\theta = \arctan\left(\frac{-2\sqrt{3}}{2}\right) = -\frac{\pi}{3}$ (or $\frac{5\pi}{3}$), $\phi = \arccos\left(\frac{4}{4\sqrt{2}}\right) = \frac{\pi}{4}$:

$$\left(4\sqrt{2},\, \frac{5\pi}{3},\, \frac{\pi}{4}\right).$$

(b) $\rho = \sqrt{2+2+12} = 4$, $\theta = \arctan\left(\frac{\sqrt{2}}{-\sqrt{2}}\right) = \frac{3\pi}{4}$, $\phi = \arccos\left(\frac{2\sqrt{3}}{4}\right) = \frac{\pi}{6}$:

$$\left(4,\, \frac{3\pi}{4},\, \frac{\pi}{6}\right).$$
