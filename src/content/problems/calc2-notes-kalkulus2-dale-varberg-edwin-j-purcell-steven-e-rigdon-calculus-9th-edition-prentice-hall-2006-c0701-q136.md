---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q136"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 32
question_label: "13.7 Exercise 32"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 29-32, write the given iterated integral as an iterated integral with the indicated order of integration.

$$\int_0^2\int_0^{9-x^2}\int_0^{2-x} f(x,y,z)\,dz\,dy\,dx; dx\,dz\,dy$$

## Hint

For fixed $y$ the $x$-range is $0\le x\le\min(2,\sqrt{9-y})$, and $0\le z\le 2-x$. Split at $y=5$.

## Solution

The region is $0\le x\le 2$, $0\le y\le 9-x^2$, $0\le z\le 2-x$, that is, for fixed $y$: $x\le 2$ and $x\le\sqrt{9-y}$, with $0\le z\le 2-x$. Since $\sqrt{9-y}\ge 2$ for $y\le 5$ and $\sqrt{9-y}\le 2$ for $y\ge 5$, $$\boxed{\int_0^5\int_0^2\int_0^{2-x} f(x,y,z)\,dx\,dz\,dy + \int_5^9\int_0^{\sqrt{9-y}}\int_0^{2-x} f(x,y,z)\,dx\,dz\,dy}$$
