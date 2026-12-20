---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q172"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 26
question_label: "Sample Test 26"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-32, indicate whether the given series converges or diverges and give a reason for your conclusion.

$$\sum_{n=1}^{\infty} \frac{\sqrt{n}}{n^2 + 7}$$

## Hint

The term behaves like $n^{1/2}/n^2 = n^{-3/2}$. Compare with the $p$-series $\sum n^{-3/2}$.

## Solution

For large $n$, $\frac{\sqrt{n}}{n^2+7} \sim \frac{n^{1/2}}{n^2} = \frac{1}{n^{3/2}}$. Apply the limit comparison test with $b_n = \frac{1}{n^{3/2}}$:
$$\frac{a_n}{b_n} = \frac{\sqrt{n}\,n^{3/2}}{n^2+7} = \frac{n^2}{n^2+7} \to 1.$$
Since $0 < 1 < \infty$ and $\sum_{n=1}^{\infty}\frac{1}{n^{3/2}}$ converges ($p$-series with $p = \frac{3}{2} > 1$), the given series converges.
