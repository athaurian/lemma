---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 1
question_label: "3.7 Exercise 1"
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

$$x^3 + 2x - 6 = 0; \quad [1, 2]$$

## Hint

Bisection halves a sign-changing interval: evaluate $f$ at the midpoint and keep the half where $f$ changes sign.

## Solution

Let $f(x) = x^3 + 2x - 6$. Then $f(1) = -3 < 0$ and $f(2) = 6 > 0$, so a root lies in $[1,2]$.

Halving the interval and keeping the sign-changing half:
$$
\begin{aligned}
[1,2] &\to m = 1.5,\ f(1.5) = 0.375 > 0 \Rightarrow [1, 1.5] \\
&\to m = 1.25,\ f(1.25) = -1.547 < 0 \Rightarrow [1.25, 1.5] \\
&\to m = 1.375,\ f(1.375) = -0.650 < 0 \Rightarrow [1.375, 1.5] \\
&\to m = 1.4375,\ f(1.4375) = -0.154 < 0 \Rightarrow [1.4375, 1.5] \\
&\to m = 1.46875,\ f(1.46875) = 0.106 > 0 \Rightarrow [1.4375, 1.46875] \\
&\to m = 1.453125,\ f(1.453125) = -0.026 < 0 \Rightarrow [1.453125, 1.46875] \\
&\to m = 1.460938,\ f(1.460938) = 0.040 > 0 \Rightarrow [1.453125, 1.460938]
\end{aligned}
$$
The interval width is now about $0.008$, so the root is $\boxed{1.46}$ to two decimal places (the exact root is $\approx 1.4563$).
