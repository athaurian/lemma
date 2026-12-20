---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q139"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 2
question_label: "11.9 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q139.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 621 / book p. 612)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Change the following from cylindrical to spherical coordinates.

(a) $(1,\pi/2,1)$

(b) $(-2,\pi/4,2)$

## Hint

$\rho = \sqrt{r^2+z^2}$, $\theta$ is the same (up to adding $\pi$ when $r<0$), and $\phi = \arccos(z/\rho)$.

## Solution

(a) $\rho = \sqrt{1^2+1^2} = \sqrt{2}$, $\theta = \pi/2$, and $\cos\phi = 1/\sqrt{2}$, so $\phi = \pi/4$:

$$\left(\sqrt{2},\, \frac{\pi}{2},\, \frac{\pi}{4}\right).$$

(b) $\rho = \sqrt{(-2)^2+2^2} = 2\sqrt{2}$ and $\cos\phi = 2/(2\sqrt{2}) = 1/\sqrt{2}$, so $\phi = \pi/4$. Since $r<0$, the point is really at azimuth $\theta+\pi$, hence

$$\left(2\sqrt{2},\, \frac{5\pi}{4},\, \frac{\pi}{4}\right)$$

(equivalently $\theta = -3\pi/4$).
