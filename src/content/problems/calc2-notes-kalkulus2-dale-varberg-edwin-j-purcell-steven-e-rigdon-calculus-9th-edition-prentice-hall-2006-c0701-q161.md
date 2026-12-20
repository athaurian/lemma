---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q161"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "13.8 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q161.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Volume of the solid bounded above by the sphere centered at the origin having radius $5$ and below by the plane $z = 4$.

## Hint

The sphere is $r^2 + z^2 = 25$. The plane $z = 4$ cuts it where $r = 3$.

## Solution

The solid is the spherical cap $4 \le z \le \sqrt{25 - r^2}$ with $0 \le r \le 3$:

$$V = \int_0^{2\pi}\int_0^3\int_4^{\sqrt{25-r^2}} r\,dz\,dr\,d\theta = 2\pi\int_0^3 r\left(\sqrt{25-r^2} - 4\right)dr.$$

Now $\int_0^3 r\sqrt{25-r^2}\,dr = \left[-\frac{(25-r^2)^{3/2}}{3}\right]_0^3 = \frac{125 - 64}{3} = \frac{61}{3}$ and $\int_0^3 4r\,dr = 18$, so

$$V = 2\pi\left(\frac{61}{3} - 18\right) = 2\pi\cdot\frac{7}{3} = \boxed{\frac{14\pi}{3}}.$$
