---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q140"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 36
question_label: "Concepts Test 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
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

If $P(x)$ is the Maclaurin polynomial of order 2 for $f(x)$, then $P(0) = f(0)$, $P'(0) = f'(0)$, and $P''(0) = f''(0)$.

## Hint

Write $P(x) = f(0) + f'(0)x + \frac{f''(0)}{2}x^2$ and evaluate.

## Solution

True. By definition,
$$P(x) = f(0) + f'(0)x + \frac{f''(0)}{2}x^2.$$
Evaluating,
$$P(0) = f(0), \qquad P'(x) = f'(0) + f''(0)x \Rightarrow P'(0) = f'(0), \qquad P''(x) = f''(0) \Rightarrow P''(0) = f''(0).$$
So the Maclaurin polynomial matches $f$ and its first two derivatives at $0$.
