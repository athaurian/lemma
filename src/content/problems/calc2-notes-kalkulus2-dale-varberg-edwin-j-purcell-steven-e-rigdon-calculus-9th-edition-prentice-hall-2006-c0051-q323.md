---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q323.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 98 / book p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Intermediate Value Theorem to show that $x^3 - 7x^2 + 14x - 8 = 0$ has at least one solution in the interval $[0, 5]$. Sketch the graph of $y = x^3 - 7x^2 + 14x - 8$ over $[0, 5]$. How many solutions does this equation really have?

## Hint

Check $f(0)$ and $f(5)$, then factor the cubic.

## Solution

$f(x) = x^3 - 7x^2 + 14x - 8$ is continuous, with $f(0) = -8 < 0$ and $f(5) = 12 > 0$, so the Intermediate Value Theorem gives a solution in $(0, 5)$.

Factoring, $f(x) = (x - 1)(x - 2)(x - 4)$, so the equation really has exactly three solutions: $x = 1$, $2$, and $4$. The graph crosses the $x$-axis at those three points, rising between 1 and 2, falling between 2 and 4, and rising after 4.
