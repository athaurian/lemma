---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 3
question_label: "3.7 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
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

$$2\cos x - \sin x = 0; \quad [1, 2]$$

## Hint

Bisection halves a sign-changing interval: evaluate $f$ at the midpoint and keep the half where $f$ changes sign.

## Solution

Let $f(x) = 2\cos x - \sin x$. Then $f(1) \approx 0.239 > 0$ and $f(2) \approx -1.742 < 0$, so a root lies in $[1,2]$.

Halving the interval:
$$
\begin{aligned}
[1,2] &\to m = 1.5,\ f(1.5) \approx -0.856 < 0 \Rightarrow [1, 1.5] \\
&\to m = 1.25,\ f(1.25) \approx -0.324 < 0 \Rightarrow [1, 1.25] \\
&\to m = 1.125,\ f(1.125) \approx -0.048 < 0 \Rightarrow [1, 1.125] \\
&\to m = 1.0625,\ f(1.0625) \approx 0.097 > 0 \Rightarrow [1.0625, 1.125] \\
&\to m = 1.09375,\ f(1.09375) \approx 0.026 > 0 \Rightarrow [1.09375, 1.125] \\
&\to m = 1.109375,\ f(1.109375) \approx -0.011 < 0 \Rightarrow [1.09375, 1.109375]
\end{aligned}
$$
The interval width is about $0.016$, so the root is $\boxed{1.11}$ to two decimal places (exact value $\arctan 2 \approx 1.1071$).
