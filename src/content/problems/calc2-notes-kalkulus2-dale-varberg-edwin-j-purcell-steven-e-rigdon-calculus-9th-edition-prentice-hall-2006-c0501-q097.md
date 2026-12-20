---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q097"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 57
question_label: "9.9 Exercise 57"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q097.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

Expand $x^4-3x^3+2x^2+x-2$ in a Taylor polynomial of order 4 based at 1 and show that $R_4(x)=0$ for all $x$.

## Hint

Compute the derivatives at $x=1$ and use $P_4(x)=\sum_{k=0}^{4}f^{(k)}(1)(x-1)^k/k!$. The fifth derivative is $0$.

## Solution

Let $f(x)=x^4-3x^3+2x^2+x-2$ and $h=x-1$. Then

$$f(1)=1-3+2+1-2=-1,$$
$$f'(x)=4x^3-9x^2+4x+1,\quad f'(1)=0,$$
$$f''(x)=12x^2-18x+4,\quad f''(1)=-2,$$
$$f'''(x)=24x-18,\quad f'''(1)=6,$$
$$f^{(4)}(x)=24,\quad f^{(4)}(1)=24.$$

Hence

$$P_4(x)=-1-h^2+h^3+h^4.$$

Expanding in powers of $x$ returns $x^4-3x^3+2x^2+x-2=f(x)$. Since $f^{(5)}=0$, the Lagrange remainder is $R_4(x)=\frac{f^{(5)}(\xi)}{5!}h^5=0$ for all $x$.
