---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q053"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 13
question_label: "9.9 Exercise 13"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q053.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-14, find the Taylor polynomial of order 3 based at $a$ for the given function.

$$\cot^{-1} x; \quad a = 1$$

## Hint

$(\cot^{-1} x)'=-1/(1+x^2)$. Differentiate the rational expression twice more and evaluate at $x=1$.

## Solution

Let $h=x-1$. Since $\cot^{-1} 1=\frac{\pi}{4}$ and

$$f'(x)=-\frac{1}{1+x^2},\qquad f''(x)=\frac{2x}{(1+x^2)^2},\qquad f'''(x)=\frac{2}{(1+x^2)^2}-\frac{8x^2}{(1+x^2)^3},$$

evaluating at $x=1$ gives

$$f(1)=\frac{\pi}{4},\quad f'(1)=-\frac{1}{2},\quad f''(1)=\frac{1}{2},\quad f'''(1)=\frac{1}{2}-1=-\frac{1}{2}.$$

Therefore

$$P_3(x)=\frac{\pi}{4}-\frac{h}{2}+\frac{h^2}{4}-\frac{h^3}{12},\qquad h=x-1.$$
