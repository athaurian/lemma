---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q276"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 33
question_label: "Sample Test 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q276.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Approximate $\displaystyle\int_1^2 \frac{1}{1 + x^4}\,dx$ using the Trapezoidal Rule with $n = 8$, and give an upper bound for the absolute value of the error.

## Hint

Use $|E_T| \le \frac{(b-a)^3 M_2}{12n^2}$ with $M_2 = \max|f''|$ on $[1,2]$.

## Solution

With $\Delta x = \frac18$ and $f(x) = \frac{1}{1+x^4}$, the Trapezoidal Rule gives
$$T_8 = \frac{\Delta x}{2}\left[f(1) + 2\sum_{i=1}^{7} f(x_i) + f(2)\right] \approx \boxed{0.2043149}.$$
For the error, $f''(x) = \dfrac{4x^2(5x^4 - 3)}{(1+x^4)^3}$, whose maximum absolute value on $[1,2]$ occurs at $x^4 = 1 + \frac{2\sqrt5}{5}$ ($x \approx 1.1732$), giving $M_2 \approx 1.4695$. Hence
$$|E_T| \le \frac{(2-1)^3 M_2}{12\cdot 8^2} \approx \boxed{0.0019}.$$
(The exact value is $\approx 0.2031547$, so the true error is about $0.00116$, within the bound.)
