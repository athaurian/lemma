---
id: "calc1-notes-varberg-calculus-c0366-q73"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 35
question_label: "6.7 Exercise 35"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q73.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose a random variable $Y$ has CDF
$$F(y) = \begin{cases} 0, & \text{if } y < 0 \\ \frac{2y}{y+1}, & \text{if } 0 \le y \le 1 \\ 1, & \text{if } y > 1 \end{cases}$$
Find each of the following:

(a) $P(Y < 2)$

(b) $P(0.5 < Y < 0.6)$

(c) the PDF of $Y$

(d) Use the Parabolic Rule with $n = 8$ to approximate $E(Y)$.

## Hint

$P(u < Y \le v) = F(v) - F(u)$, the PDF is $F'$, and $E(Y) = \int_0^1 y F'(y)\,dy$.

## Solution

(a) Since $Y \le 1$ always, $P(Y < 2) = F(2) = \boxed{1}$.

(b)
$$P(0.5 < Y < 0.6) = F(0.6) - F(0.5) = \frac{1.2}{1.6} - \frac{1.0}{1.5} = \frac{3}{4} - \frac{2}{3} = \boxed{\frac{1}{12}}.$$

(c) For $0 < y < 1$,
$$f(y) = F'(y) = \frac{2(y+1) - 2y}{(y+1)^2} = \boxed{\frac{2}{(y+1)^2}},$$
and $f(y) = 0$ outside $[0,1]$.

(d) $E(Y) = \int_0^1 \frac{2y}{(y+1)^2}\,dy$. With $h = 1/8$ and $g(y) = \frac{2y}{(y+1)^2}$, the Parabolic Rule gives
$$E(Y) \approx \frac{h}{3}\Big[g(0) + 4g(1/8) + 2g(2/8) + 4g(3/8) + 2g(4/8) + 4g(5/8) + 2g(6/8) + 4g(7/8) + g(1)\Big] = \boxed{\frac{37618556681}{97394497200}} \approx 0.38625.$$
For comparison, the exact value is $\int_0^1\frac{2y}{(y+1)^2}dy = 2\ln 2 - 1 \approx 0.38629$, so the approximation is accurate to four decimals.
