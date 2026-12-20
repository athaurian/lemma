---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q046"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 6
question_label: "9.9 Exercise 6"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q046.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the Maclaurin polynomial of order 4 for $f(x)$ and use it to approximate $f(0.12)$.

$$f(x) = \sqrt{1+x}$$

## Hint

Apply the binomial series $(1+x)^{1/2}=\sum_{k\ge 0}\binom{1/2}{k}x^k$ up to $k=4$.

## Solution

Using the binomial coefficients $\binom{1/2}{1}=\frac12$, $\binom{1/2}{2}=-\frac18$, $\binom{1/2}{3}=\frac{1}{16}$, $\binom{1/2}{4}=-\frac{5}{128}$,

$$P_4(x)=1+\frac{x}{2}-\frac{x^2}{8}+\frac{x^3}{16}-\frac{5x^4}{128}.$$

Substituting $x=0.12$,

$$P_4(0.12)=1+0.06-0.0018+0.000108-0.0000081=1.0582999.$$

Therefore $f(0.12)=\sqrt{1.12}\approx 1.058300$ (the true value is $1.058301\ldots$).
