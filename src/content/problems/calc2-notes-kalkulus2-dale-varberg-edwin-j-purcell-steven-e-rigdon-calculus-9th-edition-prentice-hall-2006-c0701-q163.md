---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q163"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.8 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q163.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Volume of the solid bounded above by the sphere $r^2 + z^2 = 5$ and below by the paraboloid $r^2 = 4z$

## Hint

The surfaces meet where $r^2 + \frac{r^4}{16} = 5$. Solve for $r^2$ first.

## Solution

On the intersection, $z = r^2/4$ and $r^2 + z^2 = 5$, so with $s = r^2$,

$$s + \frac{s^2}{16} = 5 \implies s^2 + 16s - 80 = 0 \implies s = 4,$$

hence $r = 2$ and $z = 1$. The solid is $r^2/4 \le z \le \sqrt{5 - r^2}$ for $0 \le r \le 2$:

$$V = \int_0^{2\pi}\int_0^2\int_{r^2/4}^{\sqrt{5-r^2}} r\,dz\,dr\,d\theta = 2\pi\int_0^2 r\left(\sqrt{5-r^2} - \frac{r^2}{4}\right)dr.$$

$$= 2\pi\left[\frac{5\sqrt{5} - 1}{3} - 1\right] = 2\pi\cdot\frac{5\sqrt{5}-4}{3} = \boxed{\frac{2\pi(5\sqrt{5}-4)}{3}}.$$
