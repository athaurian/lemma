---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q042"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 2
question_label: "9.9 Exercise 2"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q042.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the Maclaurin polynomial of order 4 for $f(x)$ and use it to approximate $f(0.12)$.

$$f(x) = e^{-3x}$$

## Hint

Use $P_4(x)=\sum_{k=0}^{4} f^{(k)}(0)\,x^k/k!$ with $f^{(k)}(x)=(-3)^k e^{-3x}$, then substitute $x=0.12$.

## Solution

Since $f^{(k)}(x)=(-3)^k e^{-3x}$, we have $f^{(k)}(0)=(-3)^k$. Hence

$$P_4(x)=1-3x+\frac{9}{2}x^2-\frac{9}{2}x^3+\frac{27}{8}x^4.$$

Substituting $x=0.12$,

$$P_4(0.12)=1-0.36+0.0648-0.007776+0.00069984=0.69772384.$$

Therefore $f(0.12)=e^{-0.36}\approx 0.697724$ (the true value is $0.697676\ldots$).
