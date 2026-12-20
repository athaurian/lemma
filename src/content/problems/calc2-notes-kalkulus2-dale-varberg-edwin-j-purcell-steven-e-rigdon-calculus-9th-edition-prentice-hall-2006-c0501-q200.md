---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q200"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 54
question_label: "Sample Test 54"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q200.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Maclaurin polynomial of order 4 for $f(x)$, and use it to approximate $f(0.1)$.
(a) $f(x) = xe^x$
(b) $f(x) = \cosh x$

## Hint

Build each polynomial from known Maclaurin series, then evaluate at $x = 0.1$.

## Solution

(a) Using $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \cdots$,
$$xe^x = x + x^2 + \frac{x^3}{2} + \frac{x^4}{6} + \frac{x^5}{24} + \cdots$$
so $P_4(x) = x + x^2 + \frac{x^3}{2} + \frac{x^4}{6}$. At $x = 0.1$,
$$f(0.1) \approx 0.1 + 0.01 + 0.0005 + 0.0000166667 \approx 0.1105167,$$
while $0.1e^{0.1} \approx 0.1105171$.

(b) Using $\cosh x = 1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots$,
$$P_4(x) = 1 + \frac{x^2}{2} + \frac{x^4}{24}.$$
At $x = 0.1$,
$$f(0.1) \approx 1 + 0.005 + 0.0000041667 \approx 1.0050042,$$
matching $\cosh 0.1 \approx 1.0050042$.
