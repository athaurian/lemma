---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q054"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 14
question_label: "9.9 Exercise 14"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q054.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-14, find the Taylor polynomial of order 3 based at $a$ for the given function.

$$\sqrt{x}; \quad a = 2$$

## Hint

$f(x)=x^{1/2}$, so $f^{(k)}(x)$ is a constant times $x^{1/2-k}$. Evaluate at $x=2$.

## Solution

Let $h=x-2$. The derivatives are

$$f'(x)=\frac{1}{2}x^{-1/2},\qquad f''(x)=-\frac{1}{4}x^{-3/2},\qquad f'''(x)=\frac{3}{8}x^{-5/2}.$$

At $x=2$:

$$f(2)=\sqrt{2},\quad f'(2)=\frac{1}{2\sqrt{2}},\quad f''(2)=-\frac{1}{8\sqrt{2}},\quad f'''(2)=\frac{3}{32\sqrt{2}}.$$

Therefore

$$P_3(x)=\sqrt{2}+\frac{h}{2\sqrt{2}}-\frac{h^2}{16\sqrt{2}}+\frac{h^3}{64\sqrt{2}},\qquad h=x-2.$$
