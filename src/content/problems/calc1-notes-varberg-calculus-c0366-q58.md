---
id: "calc1-notes-varberg-calculus-c0366-q58"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 20
question_label: "6.7 Exercise 20"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q58.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A continuous random variable $X$ is said to have a uniform distribution on the interval $[a, b]$ if the PDF has the form
$$f(x) = \begin{cases} \frac{1}{b-a}, & \text{if } a \le x \le b \\ 0, & \text{otherwise} \end{cases}$$

(a) Find the probability that the value of $X$ is closer to $a$ than it is to $b$.

(b) Find the expected value of $X$.

(c) Find the CDF of $X$.

## Hint

"Closer to $a$ than to $b$" means $X < (a+b)/2$; the PDF is constant $1/(b-a)$.

## Solution

The PDF is $f(x) = \frac{1}{b-a}$ on $[a,b]$.

(a) The midpoint is $m = \frac{a+b}{2}$. Being closer to $a$ means $X < m$, so
$$P(X < m) = \int_a^m \frac{dx}{b-a} = \frac{m-a}{b-a} = \frac{(a+b)/2-a}{b-a} = \boxed{\frac{1}{2}}.$$
By symmetry exactly half the probability lies on each side of the midpoint.

(b)
$$E(X) = \int_a^b x\cdot\frac{dx}{b-a} = \frac{1}{b-a}\cdot\frac{b^2-a^2}{2} = \boxed{\frac{a+b}{2}}.$$

(c) For $a \le x \le b$,
$$F(x) = \int_a^x \frac{dt}{b-a} = \boxed{\frac{x-a}{b-a}},$$
with $F(x) = \boxed{0}$ for $x < a$ and $F(x) = \boxed{1}$ for $x > b$.
