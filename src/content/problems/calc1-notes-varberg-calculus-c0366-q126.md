---
id: "calc1-notes-varberg-calculus-c0366-q126"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 24
question_label: "6.8 Sample Test 24"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q126.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $X$ be a continuous random variable with PDF
$$f(x) = \begin{cases} \frac{8-x^3}{12}, & \text{if } 0 \le x \le 2 \\ 0, & \text{otherwise} \end{cases}$$

(a) Find $P(X \ge 1)$.

(b) Find the probability that $X$ is closer to 0 than it is to 1.

(c) Find $E(X)$.

(d) Find the CDF of $X$.

## Hint

First check $\int_0^2 \frac{8-x^3}{12}dx = \frac{16-4}{12} = 1$. "Closer to 0 than 1" means $X < 1/2$.

## Solution

(a)
$$P(X \ge 1) = \int_1^2 \frac{8-x^3}{12}\,dx = \frac{1}{12}\left[8x-\frac{x^4}{4}\right]_1^2 = \frac{12-\frac{31}{4}}{12} = \boxed{\frac{17}{48}}.$$

(b) Closer to 0 than to 1 means $X < 1/2$:
$$P\left(X<\frac{1}{2}\right) = \int_0^{1/2}\frac{8-x^3}{12}\,dx = \frac{1}{12}\left(4-\frac{1}{64}\right) = \boxed{\frac{85}{256}}.$$

(c)
$$E(X) = \int_0^2 x\cdot\frac{8-x^3}{12}\,dx = \frac{1}{12}\left[4x^2-\frac{x^5}{5}\right]_0^2 = \frac{16-\frac{32}{5}}{12} = \boxed{\frac{4}{5}}.$$

(d) For $0 \le x \le 2$,
$$F(x) = \int_0^x \frac{8-t^3}{12}\,dt = \frac{8x-\frac{x^4}{4}}{12} = \boxed{\frac{x(32-x^3)}{48}},$$
with $F(x) = 0$ for $x<0$ and $F(x)=1$ for $x>2$.
