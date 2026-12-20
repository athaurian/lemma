---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q155"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "13.8 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q155.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the integral which is given in cylindrical or spherical coordinates, and describe the region $R$ of integration.

$$\int_0^{\pi/4}\int_0^3\int_0^{9-r^2} zr\,dz\,dr\,d\theta$$

## Hint

Integrate $z r$ in $z$ first, which gives $\frac{1}{2}(9-r^2)^2 r$, then expand the polynomial in $r$.

## Solution

$$\int_0^{\pi/4}\int_0^3\int_0^{9-r^2} zr\,dz\,dr\,d\theta = \frac{\pi}{4}\int_0^3 \frac{(9-r^2)^2}{2}\,r\,dr.$$

Expand $(9-r^2)^2 r = 81r - 18r^3 + r^5$, so

$$\frac{\pi}{8}\left[\frac{81r^2}{2} - \frac{18r^4}{4} + \frac{r^6}{6}\right]_0^3 = \frac{\pi}{8}\left(\frac{729}{2} - \frac{729}{2} + \frac{729}{6}\right) = \frac{\pi}{8}\cdot\frac{243}{2} = \boxed{\frac{243\pi}{16}}.$$

The region is the part of the solid under the paraboloid $z = 9 - r^2$ (above the $xy$-plane, $r \le 3$) that lies in the first octant sector $0 \le \theta \le \pi/4$.
