---
id: "calc1-notes-varberg-calculus-c0366-q66"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 28
question_label: "6.7 Exercise 28"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q66.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A company monitors the total impurities in incoming batches of chemicals. The PDF for total impurity $X$ in a batch, measured in parts per million (PPM), has PDF $f(x) = kx^2(200-x)^8$, $0 \le x \le 200$.

(a) Find the value of $k$ that makes this a valid PDF.

(b) The company does not accept batches whose total impurity is 100 or above. What is the probability that a batch is not accepted?

(c) Find the expected value of the total impurity in PPM.

(d) Find the CDF $F(x)$.

(e) Let $Y$ denote the total impurity in percent, rather than in PPM. What is the CDF of $Y$?

## Hint

Substitute $x = 200u$: $\int_0^{200}x^2(200-x)^8dx = 200^{11}B(3,9) = 200^{11}/495$.

## Solution

(a) With $x = 200u$,
$$\int_0^{200} x^2(200-x)^8\,dx = 200^{11}B(3,9) = \frac{200^{11}}{495},$$
since $B(3,9) = \frac{2!\,8!}{11!} = \frac{1}{495}$. Hence $k = \frac{495}{200^{11}} = \boxed{\frac{99}{4096\cdot 10^{21}}}$.

(b)
$$P(X \ge 100) = k\int_{100}^{200} x^2(200-x)^8\,dx = \boxed{\frac{67}{2048}} \approx 0.0327.$$
So about $3.3\%$ of batches are not accepted.

(c)
$$E(X) = k\int_0^{200}x^3(200-x)^8\,dx = \frac{B(4,9)}{B(3,9)}\cdot 200 = \frac{3}{12}\cdot 200 = \boxed{50} \text{ PPM}.$$

(d) For $0 \le x \le 200$,
$$F(x) = \boxed{k\int_0^x t^2(200-t)^8\,dt}.$$
$F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 200$.

(e) $1$ percent $= 10\,000$ PPM, so $Y = X/10000$ and
$$F_Y(y) = P(Y \le y) = P(X \le 10000y) = \boxed{F(10000y)}.$$
