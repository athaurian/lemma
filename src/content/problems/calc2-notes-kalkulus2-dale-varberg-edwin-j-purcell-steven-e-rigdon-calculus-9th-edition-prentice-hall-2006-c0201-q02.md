---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 2
question_label: "3.7 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 204)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, use the Bisection Method to approximate the real root of the given equation on the given interval. Each answer should be accurate to two decimal places.

$$x^5 + 5x^3 + 1 = 0; \quad [-1, 0]$$

## Hint

Bisection halves a sign-changing interval: evaluate $f$ at the midpoint and keep the half where $f$ changes sign.

## Solution

Let $f(x) = x^5 + 5x^3 + 1$. Then $f(-1) = -5 < 0$ and $f(0) = 1 > 0$, so a root lies in $[-1,0]$.

Halving the interval:
$$
\begin{aligned}
[-1,0] &\to m = -0.5,\ f(-0.5) = 0.344 > 0 \Rightarrow [-1, -0.5] \\
&\to m = -0.75,\ f(-0.75) = -1.348 < 0 \Rightarrow [-0.75, -0.5] \\
&\to m = -0.625,\ f(-0.625) = -0.316 < 0 \Rightarrow [-0.625, -0.5] \\
&\to m = -0.5625,\ f(-0.5625) = 0.053 > 0 \Rightarrow [-0.625, -0.5625] \\
&\to m = -0.59375,\ f(-0.59375) = -0.121 < 0 \Rightarrow [-0.59375, -0.5625] \\
&\to m = -0.578125,\ f(-0.578125) = -0.031 < 0 \Rightarrow [-0.578125, -0.5625]
\end{aligned}
$$
The interval width is about $0.016$; one more halving brings it below $0.008$. The root is $\boxed{-0.57}$ to two decimal places (exact value $\approx -0.5725$).
