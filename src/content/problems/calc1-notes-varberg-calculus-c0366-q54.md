---
id: calc1-notes-varberg-calculus-c0366-q54
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 16
question_label: 6.7 Exercise 16
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q54.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 368)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q53
---

## Problem

$$f(x) = \begin{cases} \frac{\pi}{8}\cos\frac{\pi x}{8}, & 0 \le x \le 4 \\ 0, & \text{otherwise} \end{cases}$$

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

## Hint

$P(X \ge 2) = \int_2^b f(x)\,dx$, $E(X) = \int_a^b xf(x)\,dx$, and $F(x) = \int_a^x f(t)\,dt$.

## Solution

First check that $f$ is a PDF: $\int_a^b f(x)\,dx = 1$.
$$P(X \ge 2) = \int_2^b f(x)\,dx = \boxed{1 - \frac{\sqrt{2}}{2}}, \qquad E(X) = \int_a^b xf(x)\,dx = \boxed{4 - \frac{8}{\pi}}.$$
For the CDF, $F(x) = \int_a^x f(t)\,dt$ for $a \le x \le b$, with $F(x) = 0$ for $x < a$ and $F(x) = 1$ for $x > b$:
$$F(x) = \begin{cases} \boxed{0}, & x < 0 \\ \boxed{\sin\frac{\pi x}{8}}, & 0 \le x \le 4 \\ \boxed{1}, & x > 4 \end{cases}$$
