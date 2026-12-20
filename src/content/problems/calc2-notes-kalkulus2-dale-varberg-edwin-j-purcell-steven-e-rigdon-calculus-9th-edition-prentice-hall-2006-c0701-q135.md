---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 31
question_label: "13.7 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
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

$$\int_0^2\int_0^{9-x^2}\int_0^{2-x} f(x,y,z)\,dz\,dy\,dx; dy\,dx\,dz$$

## Hint

The region is $0\le x\le 2$, $0\le y\le 9-x^2$, $0\le z\le 2-x$.

## Solution

The region is $0\le x\le 2$, $0\le y\le 9-x^2$, $0\le z\le 2-x$. Since $z\le 2-x$ gives $x\le 2-z$ and $y$ is independent of $z$: $$\boxed{\int_0^2\int_0^{2-z}\int_0^{9-x^2} f(x,y,z)\,dy\,dx\,dz}$$
