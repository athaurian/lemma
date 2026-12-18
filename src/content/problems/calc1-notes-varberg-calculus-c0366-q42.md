---
id: calc1-notes-varberg-calculus-c0366-q42
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 4
question_label: 6.7 Exercise 4
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q42.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 368)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0366-q46
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q46
- calc1-notes-varberg-calculus-c0366-q45
- calc1-notes-varberg-calculus-c0366-q44
- calc1-notes-varberg-calculus-c0366-q43
- calc1-notes-varberg-calculus-c0366-q41
- calc1-notes-varberg-calculus-c0366-q40
- calc1-notes-varberg-calculus-c0366-q39
---

## Problem

| $x_i$ | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $p_i$ | 0.1 | 0.2 | 0.4 | 0.2 | 0.1 |

In Problems 1-8, a discrete probability distribution for a random variable $X$ is given. Use the given distribution to find (a) $P(X \ge 2)$ and (b) $E(X)$.

## Hint

$P(X \ge 2)$ is the sum of the probabilities of the values at least 2; $E(X) = \sum x_ip_i$.

## Solution

The probabilities sum to $1$. Summing over the values at least 2,
$$P(X \ge 2) = 0.1 = \boxed{\frac{1}{10}},$$
and
$$E(X) = \sum x_ip_i = -2\cdot 0.1 + -1\cdot 0.2 + 0\cdot 0.4 + 1\cdot 0.2 + 2\cdot 0.1 = \boxed{0}.$$
