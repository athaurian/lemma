---
id: calc1-notes-varberg-calculus-c0366-q46
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 8
question_label: 6.7 Exercise 8
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q46.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 368)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q45
- calc1-notes-varberg-calculus-c0366-q44
- calc1-notes-varberg-calculus-c0366-q43
- calc1-notes-varberg-calculus-c0366-q42
- calc1-notes-varberg-calculus-c0366-q41
- calc1-notes-varberg-calculus-c0366-q40
- calc1-notes-varberg-calculus-c0366-q39
---

## Problem

$p_i = \frac{(2-i)^2}{10}$, $x_i = i$, $i = 0, 1, 2, 3, 4$.

In Problems 1-8, a discrete probability distribution for a random variable $X$ is given. Use the given distribution to find (a) $P(X \ge 2)$ and (b) $E(X)$.

## Hint

Compute the five probabilities $(2-i)^2/10$ and sum over $x_i \ge 2$.

## Solution

Here
$$p_0 = \frac{4}{10}, \quad p_1 = \frac{1}{10}, \quad p_2 = 0, \quad p_3 = \frac{1}{10}, \quad p_4 = \frac{4}{10},$$
which sums to $1$. Then
$$P(X \ge 2) = p_2 + p_3 + p_4 = 0 + \frac{1}{10} + \frac{4}{10} = \boxed{\frac{1}{2}},$$
$$E(X) = \sum_{i=0}^4 i\cdot\frac{(2-i)^2}{10} = \frac{0 + 1 + 0 + 3 + 16}{10} = \boxed{2}.$$
