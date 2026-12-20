---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q156"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 10
question_label: "Sample Test 10"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q156.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$\sum_{k=1}^{\infty}\left(\frac{1}{k} - \frac{1}{k+2}\right)$$

## Hint

Telescope the partial sum, keeping the terms that do not cancel at the start and at the end.

## Solution

The $n$th partial sum is
$$S_n = \sum_{k=1}^{n}\left(\frac{1}{k} - \frac{1}{k+2}\right).$$
Write out the terms:
$$S_n = \left(1 - \frac{1}{3}\right) + \left(\frac{1}{2} - \frac{1}{4}\right) + \left(\frac{1}{3} - \frac{1}{5}\right) + \cdots + \left(\frac{1}{n} - \frac{1}{n+2}\right).$$
All terms cancel except $1$, $\frac{1}{2}$, $-\frac{1}{n+1}$ and $-\frac{1}{n+2}$:
$$S_n = 1 + \frac{1}{2} - \frac{1}{n+1} - \frac{1}{n+2}.$$
As $n \to \infty$ this goes to $\frac{3}{2}$. The series converges with sum $\frac{3}{2}$.
