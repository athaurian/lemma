---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q180"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 34
question_label: "Sample Test 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q180.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-36, state whether the given series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty}\frac{(-1)^n n^3}{2^n}$$

## Hint

Apply the ratio test to the series of absolute values $\sum \frac{n^3}{2^n}$.

## Solution

Consider the series of absolute values $\sum_{n=1}^{\infty}\frac{n^3}{2^n}$ and apply the ratio test:
$$\frac{(n+1)^3/2^{n+1}}{n^3/2^n} = \frac{1}{2}\left(\frac{n+1}{n}\right)^3 \to \frac{1}{2} < 1.$$
So $\sum_{n=1}^{\infty}\frac{n^3}{2^n}$ converges, which means the given series converges absolutely.
