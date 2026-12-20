---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q235"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 9
question_label: "9.2 Exercise 9"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q235.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–14, indicate whether the given series converges or diverges. If it converges, find its sum. Hint: It may help you to write out the first few terms of the series.*

9. $\displaystyle\sum_{k=1}^{\infty} \frac{k!}{100^{k}}$

## Hint

Look at the ratio of consecutive terms.

## Solution

Let $a_k = \dfrac{k!}{100^{k}}$. Then

$$\frac{a_{k+1}}{a_k} = \frac{(k+1)!}{100^{k+1}} \cdot \frac{100^{k}}{k!} = \frac{k+1}{100}.$$

For $k \ge 100$ this ratio is at least $\frac{101}{100} > 1$, so the terms grow without bound, $\lim_{k \to \infty} a_k = \infty$. By the $n$th-Term Test the series diverges.
