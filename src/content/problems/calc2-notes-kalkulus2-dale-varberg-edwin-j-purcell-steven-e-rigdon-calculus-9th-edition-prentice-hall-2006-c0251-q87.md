---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q87"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 59
question_label: "4.4 Exercise 59"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Figure 4 shows the graph of a function $f$ that has a continuous third derivative. The dashed lines are tangent to the graph of $y = f(x)$ at the points $(0, 2)$ and $(3, 0)$. Based on what is shown, tell, if possible,
whether the following integrals are positive, negative, or zero.

(a) $\int_0^3 f(x)\,dx$

(b) $\int_0^3 f'(x)\,dx$

(c) $\int_0^3 f''(x)\,dx$

(d) $\int_0^3 f'''(x)\,dx$

## Hint

Use $\int f = $ area, $\int f' = f(b) - f(a)$, $\int f'' = f'(b) - f'(a)$, and read the tangent slopes from the dashed lines.

## Solution

**(a) Positive.** On $[0,3]$ the graph lies above the $x$-axis (it touches it only at $x = 3$), so the area is positive.

**(b) Negative.** $\int_0^3 f'(x)\,dx = f(3) - f(0) = 0 - 2 = -2$.

**(c) Negative.** $\int_0^3 f''(x)\,dx = f'(3) - f'(0)$. The tangent at $(0,2)$ is horizontal, so $f'(0) = 0$. The tangent at $(3,0)$ is the dashed line through $(1,2)$ and $(3,0)$, with slope $\frac{0-2}{3-1} = -1$, so $f'(3) = -1$. Hence the integral equals $-1$.

**(d) Cannot be determined.** $\int_0^3 f'''(x)\,dx = f''(3) - f''(0)$, and the figure fixes only the values and slopes at two points, not the curvature at those points.
