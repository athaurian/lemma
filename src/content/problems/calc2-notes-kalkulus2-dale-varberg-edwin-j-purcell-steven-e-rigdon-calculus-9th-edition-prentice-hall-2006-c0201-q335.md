---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q335"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 17
question_label: "4.2 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q335.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-22, calculate $\int_a^b f(x)\,dx$, where $a$ and $b$ are the left and right end points for which $f$ is defined, by using the Interval Additive Property and the appropriate area formulas from plane geometry. Begin by graphing the given function.

$$f(x) = \begin{cases} 2x & \text{if } 0 \le x \le 1 \\ 2 & \text{if } 1 < x \le 2 \\ x & \text{if } 2 < x \le 5 \end{cases}$$

## Hint

The graph consists of a triangle, a rectangle, and a trapezoid.

## Solution

On $[0,5]$:
$$\int_0^5 f(x)\,dx = \underbrace{\int_0^1 2x\,dx}_{\text{triangle: }1} + \underbrace{\int_1^2 2\,dx}_{\text{rectangle: }2} + \underbrace{\int_2^5 x\,dx}_{\text{trapezoid: }\frac{25-4}{2}} = 1 + 2 + \frac{21}{2} = \boxed{\frac{27}{2}}.$$
