---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q237"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 14
question_label: "13.10 Sample Test Problem 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q237.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the moment of inertia of the lamina of Problem 13 with respect to the $x$-axis.

## Hint

The moment of inertia about the $x$-axis is $I_x = \iint y^2\delta(x,y)\,dA$.

## Solution

For the lamina $1\le x\le 3$, $0\le y\le 2$ with $\delta = xy^2$,
$$I_x = \iint y^2\delta\,dA = \int_1^3\int_0^2 xy^4\,dy\,dx = \left[\frac{x^2}{2}\right]_1^3\left[\frac{y^5}{5}\right]_0^2 = 4\cdot\frac{32}{5} = \boxed{\frac{128}{5}}$$
