---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q043"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 3
question_label: "9.9 Exercise 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q043.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the Maclaurin polynomial of order 4 for $f(x)$ and use it to approximate $f(0.12)$.

$$f(x) = \sin 2x$$

## Hint

Differentiate $\sin 2x$ four times and evaluate at $0$. The even-order derivatives all vanish at $0$.

## Solution

The derivatives are $f'(x)=2\cos 2x$, $f''(x)=-4\sin 2x$, $f'''(x)=-8\cos 2x$, $f^{(4)}(x)=16\sin 2x$. At $x=0$ they equal $0,2,0,-8,0$. Hence

$$P_4(x)=2x-\frac{8}{3!}x^3=2x-\frac{4}{3}x^3.$$

Substituting $x=0.12$,

$$P_4(0.12)=0.24-\frac{4}{3}(0.001728)=0.24-0.002304=0.237696.$$

Therefore $f(0.12)=\sin 0.24\approx 0.237696$ (the true value is $0.237703\ldots$).
