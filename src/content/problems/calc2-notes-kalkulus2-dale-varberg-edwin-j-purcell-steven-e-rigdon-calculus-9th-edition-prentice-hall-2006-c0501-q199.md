---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q199"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 53
question_label: "Sample Test 53"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q199.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Maclaurin polynomial of order 1 for $f(x) = x\cos x^2$ and use it to approximate $f(0.2)$.

## Hint

Only $f(0)$ and $f'(0)$ are needed. Differentiate with the product rule.

## Solution

For $f(x) = x\cos x^2$: $f(0) = 0$. Differentiating,
$$f'(x) = \cos x^2 - 2x^2\sin x^2, \qquad f'(0) = 1.$$
The Maclaurin polynomial of order 1 is
$$P_1(x) = f(0) + f'(0)x = x.$$
Therefore
$$f(0.2) \approx 0.2.$$
The exact value is $0.2\cos 0.04 \approx 0.199840$, so the approximation is off by about $1.6 \times 10^{-4}$.
