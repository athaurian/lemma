---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q056"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 16
question_label: "9.9 Exercise 16"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q056.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Taylor polynomial of order 4 based at 2 for $f(x)=x^4$ and show that it represents $f(x)$ exactly.

## Hint

Evaluate the derivatives $4x^3$, $12x^2$, $24x$, $24$ at $x=2$ and form $P_4(x)=\sum_{k=0}^{4} f^{(k)}(2)(x-2)^k/k!$.

## Solution

At $x=2$:

$$f(2)=16,\quad f'(2)=4\cdot 8=32,\quad f''(2)=12\cdot 4=48,\quad f'''(2)=24\cdot 2=48,\quad f^{(4)}(2)=24.$$

Hence

$$P_4(x)=16+32h+24h^2+8h^3+h^4,\qquad h=x-2.$$

Expanding $(2+h)^4=16+32h+24h^2+8h^3+h^4$ shows that $P_4(x)=(x)^4=f(x)$ exactly. Equivalently, the remainder is $R_4(x)=f^{(5)}(\xi)h^5/5!=0$ since $f^{(5)}=0$.
