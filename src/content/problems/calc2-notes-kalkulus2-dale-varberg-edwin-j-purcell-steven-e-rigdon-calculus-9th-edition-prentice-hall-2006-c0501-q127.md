---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 23
question_label: "Concepts Test 23"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q127.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

$\frac{1}{3} + \left(\frac{1}{3}\right)^2 + \left(\frac{1}{3}\right)^3 + \cdots + \left(\frac{1}{3}\right)^{1000} < \frac{1}{2}$.

## Hint

This is a finite geometric sum. Use $\frac{r - r^{N+1}}{1-r}$ with $r = \frac{1}{3}$.

## Solution

True. This is a finite geometric series with $r = \frac{1}{3}$ and $1000$ terms:
$$\sum_{k=1}^{1000}\left(\frac{1}{3}\right)^k = \frac{\frac{1}{3} - \left(\frac{1}{3}\right)^{1001}}{1 - \frac{1}{3}} = \frac{1}{2}\left(1 - \left(\frac{1}{3}\right)^{1000}\right) < \frac{1}{2}.$$
The infinite sum would equal $\frac{1/3}{1 - 1/3} = \frac{1}{2}$, and the finite sum is strictly smaller.
