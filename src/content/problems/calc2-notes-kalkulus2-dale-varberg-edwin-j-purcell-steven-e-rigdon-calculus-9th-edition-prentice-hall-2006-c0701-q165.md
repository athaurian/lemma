---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q165"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 13
question_label: "13.8 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q165.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Center of mass of the homogeneous solid bounded above by $z = 12 - 2x^2 - 2y^2$ and below by $z = x^2 + y^2$

## Hint

The surfaces meet at $r = 2$. Symmetry gives $\bar x = \bar y = 0$, so only $\bar z$ needs an integral.

## Solution

The surfaces meet where $12 - 2r^2 = r^2$, that is, $r = 2$. By symmetry about the $z$-axis, $\bar x = \bar y = 0$.

$$V = \int_0^{2\pi}\int_0^2\int_{r^2}^{12-2r^2} r\,dz\,dr\,d\theta = 2\pi\int_0^2 (12 - 3r^2)r\,dr = 2\pi\left[6r^2 - \frac{3r^4}{4}\right]_0^2 = 24\pi.$$

$$\iiint z\,dV = \int_0^{2\pi}\int_0^2\int_{r^2}^{12-2r^2} z r\,dz\,dr\,d\theta = \pi\int_0^2\left[(12-2r^2)^2 - r^4\right]r\,dr = \pi\int_0^2 (144r - 48r^3 + 3r^5)\,dr = 128\pi.$$

Hence $\bar z = \frac{128\pi}{24\pi} = \frac{16}{3}$ and the center of mass is $\boxed{(0, 0, \frac{16}{3})}$.
