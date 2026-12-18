---
id: "calc1-notes-varberg-calculus-c0366-q67"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 29
question_label: "6.7 Exercise 29"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q67.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 20
    id: calc1-notes-varberg-calculus-c0366-q58

---

## Problem

Suppose that $X$ is a random variable that has a uniform distribution on the interval $[0, 1]$. (See Problem 20.) The point $(1, X)$ is plotted in the plane. Let $Y$ be the distance from $(1, X)$ to the origin. Find the CDF and the PDF of the random variable $Y$. Hint: Find the CDF first.

## Hint

$Y = \sqrt{1+X^2}$ takes values in $[1,\sqrt{2}]$, and $P(Y \le y) = P(X \le \sqrt{y^2-1})$.

## Solution

The distance is $Y = \sqrt{1 + X^2}$, with $X$ uniform on $[0,1]$; so $Y$ ranges over $[1,\sqrt{2}]$, and for such $y$
$$F_Y(y) = P(Y \le y) = P(1 + X^2 \le y^2) = P(X \le \sqrt{y^2-1}) = \boxed{\sqrt{y^2-1}},$$
because $P(X \le u) = u$ on $[0,1]$. Then $F_Y(y) = 0$ for $y < 1$ and $F_Y(y) = 1$ for $y > \sqrt{2}$.

Differentiating,
$$f_Y(y) = F_Y'(y) = \boxed{\frac{y}{\sqrt{y^2-1}}}, \qquad 1 < y < \sqrt{2}.$$
