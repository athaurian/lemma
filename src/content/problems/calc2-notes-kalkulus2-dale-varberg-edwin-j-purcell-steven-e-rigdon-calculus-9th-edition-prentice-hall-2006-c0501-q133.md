---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 29
question_label: "Concepts Test 29"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If the power series $\sum_{n=0}^{\infty} a_n(x-3)^n$ converges at $x = -1.1$, then it also converges at $x = 7$.

## Hint

The center is $3$. Convergence at $x = -1.1$ forces the radius to be at least the distance from $3$ to $-1.1$. Compare with the distance from $3$ to $7$.

## Solution

True. The series is centered at $x = 3$. If it converges at $x = -1.1$, then its radius of convergence $R$ satisfies
$$R \ge |-1.1 - 3| = 4.1.$$
The distance from the center to $x = 7$ is $|7 - 3| = 4$, and
$$4 < 4.1 \le R,$$
so $x = 7$ lies strictly inside the interval of convergence. Hence the series converges (absolutely) at $x = 7$.
