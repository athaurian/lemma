---
id: "calc1-notes-varberg-calculus-c0366-q63"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 25
question_label: "6.7 Exercise 25"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q63.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The time in minutes that it takes a worker to complete a task is a random variable with PDF
$$f(x) = k(2 - |x - 2|), \qquad 0 \le x \le 4.$$

(a) Find the value of $k$ that makes this a valid PDF.

(b) What is the probability that it takes more than 3 minutes to complete the task?

(c) Find the expected value of the time to complete the task.

(d) Find the CDF $F(x)$.

(e) Let $Y$ denote the time in seconds required to complete the task. What is the CDF of $Y$? Hint: $P(Y \le y) = P(60X \le y)$.

## Hint

The graph of $2-|x-2|$ is a triangle of height 2 and base 4, so its area is 4. On each half the function is linear.

## Solution

The graph of $2 - |x-2|$ is a triangle with base $4$ and height $2$, of area $4$.

(a) $1 = k\int_0^4(2-|x-2|)dx = 4k$, so $k = \boxed{1/4}$.

(b) For $x \ge 2$, $f(x) = \frac{4-x}{4}$, so
$$P(X > 3) = \int_3^4 \frac{4-x}{4}\,dx = \boxed{\frac{1}{8}}.$$

(c) By symmetry of $f$ about $x = 2$, $E(X) = \int_0^4 xf(x)dx = \boxed{2}$ minutes.

(d) For $0 \le x \le 2$: $f(t) = t/4$, so $F(x) = x^2/8$. For $2 \le x \le 4$:
$$F(x) = \frac{1}{2} + \int_2^x \frac{4-t}{4}\,dt = \frac{1}{2} + \left[t - \frac{t^2}{8}\right]_2^x = x - \frac{x^2}{8} - 1.$$
Thus
$$F(x) = \begin{cases} \boxed{0}, & x < 0 \\ \boxed{x^2/8}, & 0 \le x \le 2 \\ \boxed{x - x^2/8 - 1}, & 2 \le x \le 4 \\ \boxed{1}, & x > 4 \end{cases}$$
(check: $F(2) = 1/2$ from both formulas, $F(4) = 1$).

(e) $Y = 60X$, so for $0 \le y \le 240$,
$$F_Y(y) = P(Y \le y) = P\left(X \le \frac{y}{60}\right) = F\left(\frac{y}{60}\right).$$
Explicitly, $F_Y(y) = \boxed{y^2/28800}$ for $0 \le y \le 120$, and $F_Y(y) = \boxed{y/60 - y^2/28800 - 1}$ for $120 \le y \le 240$.
