---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q161"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 55
question_label: "4.5 Exercise 55"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Give a proof of the Mean Value Theorem for Integrals (Theorem A) that does not use the First Fundamental Theorem of Calculus. Hint: Apply the Max-Min Existence Theorem and the Intermediate Value Theorem.

## Hint

Bound the integral between the rectangle areas from the minimum and maximum of $f$.

## Solution

Because $f$ is continuous on $[a,b]$, it attains a minimum $m$ and a maximum $M$ there (Extreme Value Theorem). For every $x$, $m\le f(x)\le M$, so by the Comparison Property
$$m(b-a)\le\int_a^b f(x)\,dx\le M(b-a),\quad\text{hence}\quad m\le\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx\le M.$$
Since $f$ attains both $m$ and $M$ on $[a,b]$, the Intermediate Value Theorem applied to the continuous function $f$ guarantees a $c\in[a,b]$ with $f(c) = \bar f$. $\blacksquare$
