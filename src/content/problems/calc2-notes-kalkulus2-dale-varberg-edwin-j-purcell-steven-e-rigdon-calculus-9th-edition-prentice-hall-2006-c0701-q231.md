---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q231"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.10 Sample Test Problem 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q231.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-8, rewrite the iterated integral with the indicated order of integration. Make a sketch first.
$$\int_0^2\int_{x^2}^4\int_0^{4-y} f(x,y,z)\,dz\,dy\,dx;\ dx\,dy\,dz$$

## Hint

The region satisfies $0\le x\le 2$, $x^2\le y\le 4$, $0\le z\le 4-y$. Describe the same solid with $x$ innermost.

## Solution

The region is $0\le x\le 2$, $x^2\le y\le 4$, $0\le z\le 4-y$. Since $0\le x\le 2$ and $x^2\le y\le 4$ mean $0\le y\le 4$ and $0\le x\le\sqrt{y}$, and $0\le z\le 4-y$ is unchanged, the region is also
$$0\le y\le 4, \qquad 0\le z\le 4-y, \qquad 0\le x\le\sqrt{y}.$$
Hence
$$\int_0^2\int_{x^2}^4\int_0^{4-y} f(x,y,z)\,dz\,dy\,dx = \int_0^4\int_0^{4-y}\int_0^{\sqrt{y}} f(x,y,z)\,dx\,dz\,dy.$$
