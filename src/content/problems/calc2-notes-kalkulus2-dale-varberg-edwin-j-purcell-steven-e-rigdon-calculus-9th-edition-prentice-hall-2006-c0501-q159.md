---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 13
question_label: "Sample Test 13"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q159.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$\sum_{k=0}^{\infty} e^{-2k}$$

## Hint

Recognize a geometric series with ratio $e^{-2}$.

## Solution

This is a geometric series with first term $1$ (at $k = 0$) and ratio $r = e^{-2}$:
$$\sum_{k=0}^{\infty} e^{-2k} = \sum_{k=0}^{\infty}\left(e^{-2}\right)^k.$$
Since $0 < e^{-2} < 1$, the series converges and
$$\sum_{k=0}^{\infty}\left(e^{-2}\right)^k = \frac{1}{1 - e^{-2}} = \frac{e^2}{e^2 - 1}.$$
