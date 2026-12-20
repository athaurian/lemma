---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q299"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 23
question_label: "9.3 Exercise 23"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q299.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 23-26, estimate the error that is made by approximating the sum of the given series by the sum of the first five terms (see Example 5).

23. $\sum_{k=1}^{\infty}\dfrac{k}{e^k}$

## Hint

Bound the tail by $\int_5^{\infty} xe^{-x}\,dx$.

## Solution

If $f(x) = xe^{-x}$ (positive, decreasing for $x \ge 1$), the error from $S_5$ is at most

$$E_5 = \sum_{k=6}^{\infty}\frac{k}{e^k} < \int_5^{\infty}xe^{-x}\,dx = \left[-(x+1)e^{-x}\right]_5^{\infty} = \frac{6}{e^5}.$$

Numerically $E_5 \lesssim \dfrac{6}{e^5} \approx 0.0404$.
