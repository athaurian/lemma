---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q181"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 35
question_label: "Sample Test 35"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-36, state whether the given series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty}(-1)^n\frac{3^n}{2^{n+8}}$$

## Hint

Simplify the term and check whether it tends to $0$.

## Solution

The absolute value of the $n$th term is
$$\frac{3^n}{2^{n+8}} = \frac{1}{2^8}\left(\frac{3}{2}\right)^n = \frac{1}{256}\left(\frac{3}{2}\right)^n.$$
Since $\frac{3}{2} > 1$, this grows without bound, so the terms of the series do not tend to $0$. By the $n$th term test, the series diverges.
