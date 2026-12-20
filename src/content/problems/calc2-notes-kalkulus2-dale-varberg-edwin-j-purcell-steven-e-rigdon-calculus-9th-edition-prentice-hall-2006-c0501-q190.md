---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q190"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 44
question_label: "Sample Test 44"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q190.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Find a power series that represents $1/(1+x)^3$ on the interval $(-1, 1)$.

## Hint

Differentiate $1/(1+x)$ twice, or use the binomial series with exponent $-3$.

## Solution

Start from $\frac{1}{1+x} = \sum_{n=0}^{\infty}(-1)^n x^n$ on $(-1, 1)$ and differentiate twice:
$$\frac{d}{dx}\frac{1}{1+x} = -\frac{1}{(1+x)^2}, \qquad \frac{d^2}{dx^2}\frac{1}{1+x} = \frac{2}{(1+x)^3}.$$
On the other hand,
$$\frac{d^2}{dx^2}\sum_{n=0}^{\infty}(-1)^n x^n = \sum_{n=2}^{\infty}(-1)^n n(n-1)x^{n-2} = \sum_{m=0}^{\infty}(-1)^{m}(m+2)(m+1)x^{m}.$$
Therefore
$$\frac{1}{(1+x)^3} = \frac{1}{2}\sum_{m=0}^{\infty}(-1)^{m}(m+2)(m+1)x^{m} = \sum_{m=0}^{\infty}(-1)^{m}\frac{(m+1)(m+2)}{2}x^{m}.$$
Written out:
$$\frac{1}{(1+x)^3} = 1 - 3x + 6x^2 - 10x^3 + 15x^4 - \cdots$$
This represents the function on $(-1, 1)$ (the interval where the original geometric series converges).
