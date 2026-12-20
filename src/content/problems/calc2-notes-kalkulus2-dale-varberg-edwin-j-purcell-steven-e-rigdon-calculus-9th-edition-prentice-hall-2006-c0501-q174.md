---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 28
question_label: "Sample Test 28"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q174.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-32, indicate whether the given series converges or diverges and give a reason for your conclusion.

$$\sum_{n=1}^{\infty} \frac{n^3 3^n}{(n+1)!}$$

## Hint

Apply the ratio test.

## Solution

Let $a_n = \frac{n^3 3^n}{(n+1)!}$. Then
$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^3 3^{n+1}}{(n+2)!}\cdot\frac{(n+1)!}{n^3 3^n} = \frac{3(n+1)^3}{n^3(n+2)}.$$
The numerator has degree $3$ and the denominator has degree $4$, so
$$\lim_{n \to \infty}\frac{a_{n+1}}{a_n} = 0 < 1.$$
By the ratio test, the series converges.
