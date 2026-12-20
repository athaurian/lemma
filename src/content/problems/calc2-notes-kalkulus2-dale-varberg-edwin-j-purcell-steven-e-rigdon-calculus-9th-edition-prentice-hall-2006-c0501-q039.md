---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q039"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 39
question_label: "9.8 Exercise 39"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

39. Let

$$
f(t) = \begin{cases}
0 & \text{if } t < 0 \\
t^{0.5} & \text{if } t \ge 0
\end{cases}
$$

Explain why $f(t)$ cannot be represented by a Maclaurin series. Also show that, if $g(t)$ gives the distance traveled by a car that is stationary for $t < 0$ and moving ahead for $t \ge 0$, $g(t)$ cannot be represented by a Maclaurin series.

## Hint

A function represented by a Maclaurin series is infinitely differentiable at $0$. Differentiate $f$ at $0$ from the right, and use that $g$ vanishes identically to the left of $0$.

## Solution

First consider $f$. Since $f(0) = 0$, the difference quotient at $0$ from the right is

$$\lim_{t \to 0^+} \frac{f(t) - f(0)}{t} = \lim_{t \to 0^+} \frac{t^{1/2}}{t} = \lim_{t \to 0^+} t^{-1/2} = \infty,$$

while from the left the quotient is $0$. Hence $f'(0)$ does not exist. A function represented by a Maclaurin series $\sum a_n t^n$ on an interval around $0$ has derivatives of every order at $0$, so $f$ cannot be represented by one.

The same conclusion follows from the coefficients: $f$ is identically $0$ for $t < 0$, so every derivative of $f$ at $0$ that exists would have to equal $0$. The only possible Maclaurin series is the zero series, which does not equal $t^{0.5}$ for $t > 0$.

Now consider $g$. Since the car is stationary for $t < 0$, $g(t) = 0$ for $t < 0$. Suppose that $g(t) = \sum a_n t^n$ for $|t| < r$. Then $g$ is infinitely differentiable at $0$ and $a_n = g^{(n)}(0)/n!$. But on $(-\infty, 0)$ the function $g$ is identically zero, so each derivative $g^{(n)}(0)$, when it exists, must equal $0$ (it equals the limit of derivatives from the left). Therefore $a_n = 0$ for every $n$, and the series is identically zero. This would force $g(t) = 0$ for all $|t| < r$. However, the car moves ahead for $t \ge 0$, so for small $t > 0$ the distance traveled satisfies $g(t) > 0$, a contradiction. Hence $g(t)$ cannot be represented by a Maclaurin series.
