---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q198"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 52
question_label: "Sample Test 52"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q198.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Maclaurin polynomial of order 2 for $f(x) = \cos x$ and use it to approximate $\cos 0.1$.

## Hint

Compute $f(0)$, $f'(0)$ and $f''(0)$, then substitute $x = 0.1$ into the polynomial.

## Solution

For $f(x) = \cos x$: $f(0) = 1$, $f'(x) = -\sin x$ so $f'(0) = 0$, and $f''(x) = -\cos x$ so $f''(0) = -1$. The Maclaurin polynomial of order 2 is
$$P_2(x) = f(0) + f'(0)x + \frac{f''(0)}{2}x^2 = 1 - \frac{x^2}{2}.$$
Therefore
$$\cos 0.1 \approx 1 - \frac{(0.1)^2}{2} = 1 - 0.005 = 0.995.$$
The exact value is $\cos 0.1 \approx 0.9950042$, so the approximation is accurate to about $4 \times 10^{-6}$.
