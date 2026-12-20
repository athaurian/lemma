---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q045"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 5
question_label: "9.9 Exercise 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q045.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the Maclaurin polynomial of order 4 for $f(x)$ and use it to approximate $f(0.12)$.

$$f(x) = \ln(1+x)$$

## Hint

The derivatives follow the pattern $f^{(k)}(x)=(-1)^{k-1}(k-1)!/(1+x)^k$, so $f^{(k)}(0)=(-1)^{k-1}(k-1)!$.

## Solution

For $k\ge 1$, $f^{(k)}(x)=(-1)^{k-1}(k-1)!/(1+x)^k$, hence $f^{(k)}(0)=(-1)^{k-1}(k-1)!$. Therefore

$$P_4(x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}.$$

Substituting $x=0.12$,

$$P_4(0.12)=0.12-0.0072+0.000576-0.00005184=0.11332416.$$

Therefore $f(0.12)=\ln 1.12\approx 0.113324$ (the true value is $0.113329\ldots$).
