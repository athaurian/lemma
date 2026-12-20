---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q166"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 14
question_label: "13.8 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q166.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Center of mass of the homogeneous solid inside $x^2 + y^2 = 4$, outside $x^2 + y^2 = 1$, below $z = 12 - x^2 - y^2$, and above $z = 0$

## Hint

The solid is the annular region $1 \le r \le 2$ under the paraboloid. Symmetry gives $\bar x = \bar y = 0$.

## Solution

In cylindrical coordinates the solid is $1 \le r \le 2$, $0 \le z \le 12 - r^2$. By symmetry, $\bar x = \bar y = 0$.

$$V = \int_0^{2\pi}\int_1^2\int_0^{12-r^2} r\,dz\,dr\,d\theta = 2\pi\int_1^2 (12 - r^2)r\,dr = 2\pi\left[6r^2 - \frac{r^4}{4}\right]_1^2 = \frac{57\pi}{2}.$$

$$\iiint z\,dV = \int_0^{2\pi}\int_1^2\int_0^{12-r^2} z r\,dz\,dr\,d\theta = \pi\int_1^2 (12-r^2)^2 r\,dr = \pi\left[72r^2 - 6r^4 + \frac{r^6}{6}\right]_1^2 = \frac{273\pi}{2}.$$

Hence $\bar z = \frac{273\pi/2}{57\pi/2} = \frac{91}{19}$ and the center of mass is $\boxed{(0, 0, \frac{91}{19})}$.
