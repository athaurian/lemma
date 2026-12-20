---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q048"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 8
question_label: "9.9 Exercise 8"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q048.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the Maclaurin polynomial of order 4 for $f(x)$ and use it to approximate $f(0.12)$.

$$f(x) = \sinh x$$

## Hint

$\sinh x = (e^x-e^{-x})/2$, so its derivatives cycle as $\cosh x$, $\sinh x$ and the even-order terms vanish at $0$.

## Solution

The derivatives are $\cosh x$, $\sinh x$, $\cosh x$, $\sinh x$, with values $1,0,1,0$ at $x=0$, while $f(0)=0$. Hence

$$P_4(x)=x+\frac{x^3}{3!}=x+\frac{x^3}{6}.$$

Substituting $x=0.12$,

$$P_4(0.12)=0.12+0.000288=0.120288.$$

Therefore $f(0.12)=\sinh 0.12\approx 0.120288$ (the true value is $0.120289\ldots$).
