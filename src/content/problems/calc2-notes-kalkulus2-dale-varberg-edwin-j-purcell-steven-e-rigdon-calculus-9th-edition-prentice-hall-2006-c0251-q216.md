---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q216"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 19
question_label: "4.7 Concepts Test 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $f$ is continuous and positive everywhere, then $\int_c^d f(x)\,dx$ is positive.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

A continuous positive function has a positive minimum on a closed interval.

## Solution

**True** (taking $c < d$, as intended). On $[c,d]$, a continuous positive $f$ attains a minimum $m > 0$, so
$$\int_c^d f(x)\,dx \ge m(d - c) > 0.$$
If $c > d$ the integral equals the negative of this and is negative, so the statement does need $c < d$.
