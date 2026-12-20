---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q191"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 45
question_label: "Sample Test 45"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q191.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Maclaurin series for $\sin^2 x$. For what values of $x$ does the series represent the function?

## Hint

Use $\sin^2 x = \frac{1}{2}(1 - \cos 2x)$ and the Maclaurin series of $\cos x$.

## Solution

Use the identity $\sin^2 x = \frac{1}{2}(1 - \cos 2x)$ and the cosine series $\cos u = \sum_{n=0}^{\infty}\frac{(-1)^n u^{2n}}{(2n)!}$:
$$\sin^2 x = \frac{1}{2} - \frac{1}{2}\sum_{n=0}^{\infty}\frac{(-1)^n(2x)^{2n}}{(2n)!} = \frac{1}{2} - \frac{1}{2} + \sum_{n=1}^{\infty}\frac{(-1)^{n+1}2^{2n-1}x^{2n}}{(2n)!}.$$
So
$$\sin^2 x = \sum_{n=1}^{\infty}\frac{(-1)^{n+1}2^{2n-1}}{(2n)!}x^{2n} = x^2 - \frac{x^4}{3} + \frac{2x^6}{45} - \cdots$$
The cosine series converges for every $u$, so this series represents $\sin^2 x$ for all real $x$ (radius of convergence $\infty$).
