---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q055"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 15
question_label: "9.9 Exercise 15"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q055.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Taylor polynomial of order 3 based at 1 for $f(x)=x^3-2x^2+3x+5$ and show that it is an exact representation of $f(x)$.

## Hint

Compute $f(1)$, $f'(1)$, $f''(1)$, $f'''(1)$, then use $P_3(x)=\sum_{k=0}^{3} f^{(k)}(1)(x-1)^k/k!$. The fourth derivative vanishes.

## Solution

$$f(x)=x^3-2x^2+3x+5,\quad f(1)=1-2+3+5=7,$$
$$f'(x)=3x^2-4x+3,\quad f'(1)=2,$$
$$f''(x)=6x-4,\quad f''(1)=2,$$
$$f'''(x)=6,\quad f'''(1)=6.$$

Hence

$$P_3(x)=7+2(x-1)+(x-1)^2+(x-1)^3.$$

Expanding,

$$7+2(x-1)+(x-1)^2+(x-1)^3=7+2x-2+x^2-2x+1+x^3-3x^2+3x-1=x^3-2x^2+3x+5=f(x).$$

The remainder is $R_3(x)=f^{(4)}(\xi)(x-1)^4/4!=0$ because $f^{(4)}=0$, which is why the representation is exact.
