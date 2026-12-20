---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q277"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 34
question_label: "Sample Test 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q277.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Approximate $\displaystyle\int_0^4 \frac{1}{1 + 2x}\,dx$ using the Parabolic Rule with $n = 8$, and give an upper bound for the absolute value of the error.

## Hint

Use $|E_S| \le \frac{(b-a)^5 M_4}{180n^4}$ with $M_4 = \max|f^{(4)}|$.

## Solution

With $n = 8$, $h = \frac{4}{8} = \frac12$ and $f(x) = \frac{1}{1+2x}$. The Parabolic Rule gives
$$S_8 = \frac{h}{3}\left[f(0) + 4(f_1 + f_3 + f_5 + f_7) + 2(f_2 + f_4 + f_6) + f(4)\right] \approx \boxed{1.1050265}.$$
The exact value is $\int_0^4 \frac{dx}{1+2x} = \frac12\ln 9 = \ln 3 \approx 1.0986123$.

For the error: $f^{(4)}(x) = \frac{384}{(1+2x)^5}$, so $M_4 = 384$ (at $x = 0$). Hence
$$|E_S| \le \frac{(4-0)^5\cdot 384}{180\cdot 8^4} = \frac{8}{15} \approx \boxed{0.5333}.$$
(The true error is about $0.0064$, well within the bound.)
