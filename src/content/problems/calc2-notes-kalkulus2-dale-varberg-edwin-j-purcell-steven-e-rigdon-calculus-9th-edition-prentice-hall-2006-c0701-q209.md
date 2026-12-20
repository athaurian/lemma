---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q209"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "13.10 Concepts Test 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q209.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_0^2\int_{-1}^1 \sin(x^3y^3)\,dx\,dy = 0$$

## Hint

For each fixed $y$ the integrand is odd in $x$, and the $x$-interval $[-1,1]$ is symmetric about the origin.

## Solution

Since $(-x)^3 = -x^3$,
$$\sin\bigl((-x)^3y^3\bigr) = \sin(-x^3y^3) = -\sin(x^3y^3),$$
so the integrand is odd in $x$. Hence $\int_{-1}^1 \sin(x^3y^3)\,dx = 0$ for every $y$, and the outer integral of $0$ is $0$. The assertion is **true**.
