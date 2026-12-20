---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q278"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 35
question_label: "Sample Test 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q278.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How large must $n$ be for the Trapezoidal Rule in order to approximate $\displaystyle\int_1^2 \frac{1}{1 + x^4}\,dx$ with an error no larger then $0.0001$?

## Hint

Use $|E_T| \le \frac{(b-a)^3 M_2}{12n^2}$ with $M_2 = \max|f''|$ on $[1,2]$.

## Solution

For $f(x) = \frac{1}{1+x^4}$, $f''(x) = \frac{4x^2(5x^4 - 3)}{(1+x^4)^3}$. Its maximum absolute value on $[1,2]$ occurs at $x^4 = 1 + \frac{2\sqrt5}{5}$ ($x \approx 1.1732$), giving $M_2 \approx 1.4695$. The error bound requires
$$\frac{(2-1)^3 M_2}{12n^2} \le 0.0001 \quad\Rightarrow\quad n^2 \ge \frac{1.4695}{12\cdot 10^{-4}} \approx 1224.6 \quad\Rightarrow\quad n \ge 34.99.$$
So $\boxed{n \ge 35}$ suffices (the Trapezoidal Rule allows any $n$).
