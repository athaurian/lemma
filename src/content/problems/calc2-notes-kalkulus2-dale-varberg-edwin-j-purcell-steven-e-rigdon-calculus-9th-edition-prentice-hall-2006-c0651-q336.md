---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q336"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 336
question_label: "13.2 Exercise 33"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $f(x,y)=g(x)h(y)$ then
$$\int_a^b\int_c^d f(x,y)\,dy\,dx = \left[\int_a^b g(x)\,dx\right]\left[\int_c^d h(y)\,dy\right]$$

## Hint

In the inner integral $g(x)$ is a constant, and $\int_c^d h(y)\,dy$ is a constant for the outer integral.

## Solution

Since $f(x,y)=g(x)h(y)$ and $g(x)$ does not depend on $y$,
$$\int_c^d f(x,y)\,dy = \int_c^d g(x)h(y)\,dy = g(x)\int_c^d h(y)\,dy.$$
The factor $\int_c^d h(y)\,dy$ is a constant, so
$$\int_a^b\int_c^d f(x,y)\,dy\,dx = \int_a^b g(x)\left(\int_c^d h(y)\,dy\right)dx = \left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right).$$
