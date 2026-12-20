---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q155"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 9
question_label: "Sample Test 9"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q155.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$\sum_{k=1}^{\infty}\left(\frac{1}{\sqrt{k}} - \frac{1}{\sqrt{k+1}}\right)$$

## Hint

It telescopes: write out the first few partial sums and watch the intermediate terms cancel.

## Solution

This is a telescoping series. The $n$th partial sum is
$$S_n = \sum_{k=1}^{n}\left(\frac{1}{\sqrt{k}} - \frac{1}{\sqrt{k+1}}\right) = 1 - \frac{1}{\sqrt{n+1}},$$
because every intermediate term $\frac{1}{\sqrt{k}}$ for $2 \le k \le n$ appears once with each sign and cancels.

Since $1/\sqrt{n+1} \to 0$,
$$\sum_{k=1}^{\infty}\left(\frac{1}{\sqrt{k}} - \frac{1}{\sqrt{k+1}}\right) = \lim_{n \to \infty} S_n = 1.$$
The series converges with sum $1$.
