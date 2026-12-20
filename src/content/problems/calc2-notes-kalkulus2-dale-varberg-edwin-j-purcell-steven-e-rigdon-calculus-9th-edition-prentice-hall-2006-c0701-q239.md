---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q239"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 16
question_label: "13.10 Sample Test Problem 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q239.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 738)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate by changing to cylindrical or spherical coordinates.
(a) $$\int_0^3\int_0^{\sqrt{9-x^2}}\int_0^{2} \sqrt{x^2+y^2}\,dz\,dy\,dx$$
(b) $$\int_0^2\int_0^{\sqrt{4-x^2}}\int_0^{\sqrt{4-x^2-y^2}} z\sqrt{4-x^2-y^2}\,dz\,dy\,dx$$

## Hint

(a) The $xy$-region is a quarter disk of radius $3$ and $\sqrt{x^2+y^2} = r$. (b) The $xy$-region is a quarter disk of radius $2$ and $z$ runs to $\sqrt{4-r^2}$.

## Solution

(a) In cylindrical coordinates the region is $0\le r\le 3$, $0\le\theta\le\pi/2$, $0\le z\le 2$, and $\sqrt{x^2+y^2} = r$:
$$\int_0^3\int_0^{\sqrt{9-x^2}}\int_0^{2} \sqrt{x^2+y^2}\,dz\,dy\,dx = \int_0^{\pi/2}\int_0^3\int_0^2 r\cdot r\,dz\,dr\,d\theta = 2\cdot\frac{\pi}{2}\cdot 9 = \boxed{9\pi}.$$

(b) In cylindrical coordinates the region is $0\le r\le 2$, $0\le\theta\le\pi/2$, $0\le z\le\sqrt{4-r^2}$, and the integrand is $z\sqrt{4-r^2}$:
$$\int_0^{\pi/2}\int_0^2\int_0^{\sqrt{4-r^2}} z\sqrt{4-r^2}\,dz\,dr\,d\theta = \frac{\pi}{2}\int_0^2 \frac{(4-r^2)^{3/2}}{2}\,r\,dr.$$
With $u = 4-r^2$, $du = -2r\,dr$:
$$= \frac{\pi}{4}\int_0^4 \frac{u^{3/2}}{2}\,du = \frac{\pi}{4}\cdot\frac{32}{5} = \boxed{\frac{8\pi}{5}}.$$
