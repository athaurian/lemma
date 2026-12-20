---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q279"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 36
question_label: "Sample Test 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q279.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How large must $n$ be for the Parabolic Rule in order to approximate $\displaystyle\int_0^4 \frac{1}{1 + 2x}\,dx$ with an error no larger then $0.0001$?

## Hint

Use $|E_S| \le \frac{(b-a)^5 M_4}{180n^4}$. Remember that $n$ must be even.

## Solution

For $f(x) = \frac{1}{1+2x}$, $f^{(4)}(x) = \frac{384}{(1+2x)^5}$, so $M_4 = 384$ on $[0,4]$. The error bound requires
$$\frac{4^5\cdot 384}{180n^4} \le 10^{-4} \quad\Rightarrow\quad n^4 \ge \frac{1024\cdot 384}{180\cdot 10^{-4}} \approx 2.1845\times 10^{7} \quad\Rightarrow\quad n \ge 68.37.$$
The Parabolic Rule needs $n$ even, so the smallest admissible value is $\boxed{n = 70}$.
