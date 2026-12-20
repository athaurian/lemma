---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q163"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 17
question_label: "Sample Test 17"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q163.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$1 - \frac{2^2}{2!} + \frac{2^4}{4!} - \frac{2^6}{6!} + \cdots$$

## Hint

Write the general term as $\frac{(-1)^k 2^{2k}}{(2k)!}$ and compare with the Maclaurin series of $\cos x$ at $x = 2$.

## Solution

The $k$th term (starting at $k = 0$) is
$$\frac{(-1)^k 2^{2k}}{(2k)!} = \frac{(-1)^k 4^k}{(2k)!}.$$
The Maclaurin series of $\cos x$ is
$$\cos x = \sum_{k=0}^{\infty}\frac{(-1)^k x^{2k}}{(2k)!},$$
so the given series is the cosine series evaluated at $x = 2$:
$$1 - \frac{2^2}{2!} + \frac{2^4}{4!} - \frac{2^6}{6!} + \cdots = \cos 2.$$
The cosine series converges for all $x$, so the series converges with sum $\cos 2$.
