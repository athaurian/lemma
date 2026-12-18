---
id: "calc1-notes-varberg-calculus-c0366-q65"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 27
question_label: "6.7 Exercise 27"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q65.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Holes drilled by a machine have a diameter, measured in millimeters, that is a random variable with PDF $f(x) = kx^6(0.6-x)^8$, $0 \le x \le 0.6$.

(a) Find the value of $k$ that makes this a valid PDF.

(b) Specifications require that the hole's diameter be between 0.35 and 0.45 mm. Those units not meeting this requirement are scrapped. What is the probability that a unit is scrapped?

(c) Find the expected value of the hole's diameter.

(d) Find the CDF $F(x)$.

(e) Let $Y$ denote the hole's diameter in inches. (1 inch = 25.4 mm.) What is the CDF of $Y$?

## Hint

Substitute $x = 0.6u$ to get $\int_0^{0.6} x^6(0.6-x)^8 dx = 0.6^{15}B(7,9) = \frac{0.6^{15}}{45045}$.

## Solution

(a) With $x = 0.6u$,
$$\int_0^{0.6} x^6(0.6-x)^8\,dx = 0.6^{15}\int_0^1 u^6(1-u)^8\,du = 0.6^{15}B(7,9) = \frac{0.6^{15}}{45045},$$
since $B(7,9) = \frac{6!\,8!}{15!} = \frac{1}{45045}$. Hence
$$k = 45045\left(\frac{5}{3}\right)^{15} = \boxed{\frac{152740478515625}{1594323}} \approx 9.58\times 10^7.$$

(b)
$$P(\text{scrapped}) = 1 - P(0.35 \le X \le 0.45) = 1 - k\int_{0.35}^{0.45} x^6(0.6-x)^8\,dx \approx \boxed{0.884}.$$

(c)
$$E(X) = k\int_0^{0.6} x^7(0.6-x)^8\,dx = \frac{B(8,9)}{B(7,9)}\cdot 0.6 = \frac{7}{16}\cdot 0.6 = \frac{21}{80} = \boxed{0.2625}.$$
This is the mean of a rescaled Beta distribution with parameters $7$ and $9$, and it is not the midpoint of the range.

(d) For $0 \le x \le 0.6$,
$$F(x) = \boxed{k\int_0^x t^6(0.6-t)^8\,dt}.$$
(The polynomial is obtained by expanding $(0.6-t)^8$; no simpler closed form is needed.) $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 0.6$.

(e) $Y = X/25.4$, so
$$F_Y(y) = P(Y \le y) = P(X \le 25.4y) = \boxed{F(25.4y)},$$
with $F$ as in (d).
