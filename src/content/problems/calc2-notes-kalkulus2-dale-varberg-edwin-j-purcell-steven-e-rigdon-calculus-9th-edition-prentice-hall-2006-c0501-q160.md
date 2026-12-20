---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 14
question_label: "Sample Test 14"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q160.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$\sum_{k=0}^{\infty}\left(\frac{3}{2^k} + \frac{4}{3^k}\right)$$

## Hint

Split into two geometric series and use $\sum_{k=0}^{\infty} r^k = \frac{1}{1-r}$ for $|r| < 1$.

## Solution

Split the series into two geometric series:
$$\sum_{k=0}^{\infty}\left(\frac{3}{2^k} + \frac{4}{3^k}\right) = 3\sum_{k=0}^{\infty}\left(\frac{1}{2}\right)^k + 4\sum_{k=0}^{\infty}\left(\frac{1}{3}\right)^k.$$
Both ratios have absolute value less than $1$, so both converge:
$$3 \cdot \frac{1}{1 - \frac{1}{2}} + 4 \cdot \frac{1}{1 - \frac{1}{3}} = 3 \cdot 2 + 4 \cdot \frac{3}{2} = 6 + 6 = 12.$$
The series converges with sum $12$.
