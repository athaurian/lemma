---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q041"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 1
question_label: "9.9 Exercise 1"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q041.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the Maclaurin polynomial of order 4 for $f(x)$ and use it to approximate $f(0.12)$.

$$f(x) = e^{2x}$$

## Hint

The Maclaurin polynomial is the Taylor polynomial based at $0$, so $P_4(x)=\sum_{k=0}^{4} f^{(k)}(0)\,x^k/k!$. Compute the derivatives at $0$, then substitute $x=0.12$.

## Solution

Since $f^{(k)}(x)=2^k e^{2x}$, we have $f^{(k)}(0)=2^k$ for every $k$. Hence

$$P_4(x)=1+2x+\frac{2^2}{2!}x^2+\frac{2^3}{3!}x^3+\frac{2^4}{4!}x^4=1+2x+2x^2+\frac{4}{3}x^3+\frac{2}{3}x^4.$$

Substituting $x=0.12$,

$$P_4(0.12)=1+0.24+0.0288+0.002304+0.00013824=1.27124224.$$

Therefore $f(0.12)=e^{0.24}\approx 1.271242$ (the true value is $1.271249\ldots$).
