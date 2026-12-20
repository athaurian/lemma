---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q161"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 15
question_label: "Sample Test 15"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q161.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$0.91919191\ldots = \sum_{k=1}^{\infty} 91\left(\frac{1}{100}\right)^k$$

## Hint

The right-hand side is a geometric series with ratio $\frac{1}{100}$.

## Solution

The repeating decimal is a geometric series with first term $\frac{91}{100}$ and ratio $\frac{1}{100}$. From the right-hand side,
$$\sum_{k=1}^{\infty} 91\left(\frac{1}{100}\right)^k = 91 \cdot \frac{\frac{1}{100}}{1 - \frac{1}{100}} = 91 \cdot \frac{1}{99} = \frac{91}{99}.$$
Since $\frac{91}{99} = 0.919191\ldots$, the series converges with sum $\frac{91}{99}$.
