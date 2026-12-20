---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q142"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 38
question_label: "Concepts Test 38"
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

$f(x) = x^{5/2}$ has a second-order Maclaurin polynomial.

## Hint

Check that $f(0)$, $f'(0)$ and $f''(0)$ exist, using one-sided limits at $0$.

## Solution

True. For $x \ge 0$,
$$f(x) = x^{5/2}, \qquad f'(x) = \frac{5}{2}x^{3/2}, \qquad f''(x) = \frac{15}{4}x^{1/2},$$
and at $x = 0$ the right-hand limits give $f(0) = 0$, $f'(0) = 0$, $f''(0) = 0$. Hence the second-order Maclaurin polynomial exists and is
$$P_2(x) = 0 + 0\cdot x + \frac{0}{2}x^2 = 0.$$
(The function is only defined for $x \ge 0$ in the real domain, and the derivatives at $0$ are one-sided.)
