---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q201"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 55
question_label: "Sample Test 55"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q201.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Taylor polynomial of order 3 based at 2 for $g(x) = x^3 - 2x^2 + 5x - 7$, and show that it is an exact representation of $g(x)$.

## Hint

Compute $g(2)$, $g'(2)$, $g''(2)$ and $g'''(2)$, then form $P_3(x) = \sum_{k=0}^{3}\frac{g^{(k)}(2)}{k!}(x-2)^k$.

## Solution

Compute the derivatives at $x = 2$:
$$g(x) = x^3 - 2x^2 + 5x - 7, \qquad g(2) = 8 - 8 + 10 - 7 = 3,$$
$$g'(x) = 3x^2 - 4x + 5, \qquad g'(2) = 12 - 8 + 5 = 9,$$
$$g''(x) = 6x - 4, \qquad g''(2) = 8,$$
$$g'''(x) = 6, \qquad g'''(2) = 6.$$
The Taylor polynomial of order 3 based at 2 is
$$P_3(x) = 3 + 9(x-2) + \frac{8}{2}(x-2)^2 + \frac{6}{6}(x-2)^3 = 3 + 9(x-2) + 4(x-2)^2 + (x-2)^3.$$
To see it is exact, expand with $t = x-2$, so $x = t+2$:
$$t^3 + 4t^2 + 9t + 3 = (t+2)^3 - 2(t+2)^2 + 5(t+2) - 7 = t^3 + 6t^2 + 12t + 8 - 2t^2 - 8t - 8 + 5t + 10 - 7,$$
which simplifies to $t^3 + 4t^2 + 9t + 3$. Since $P_3(x) = g(x)$ for all $x$, the representation is exact (the 4th derivative of a cubic is zero, so the remainder vanishes).
