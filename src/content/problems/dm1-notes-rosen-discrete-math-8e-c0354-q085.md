---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q085"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 85
question_label: "85"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the principle of mathematical induction to show that $P(n)$ is true for $n = b, b+1, b+2, \ldots$, where $b$ is an integer, if $P(b)$ is true and the conditional statement $P(k) \to P(k+1)$ is true for all integers $k$ with $k \ge b$.

## Hint

Define $Q(n) = P(n + b - 1)$ for positive integers $n$ and apply ordinary induction to $Q$.

## Solution

Assume $P(b)$ is true and $P(k) \to P(k+1)$ holds for every integer $k \ge b$.

Define $Q(n) = P(n + b - 1)$ for a positive integer $n$. Then:

**Basis step.** $Q(1) = P(b)$ is true.

**Inductive step.** Suppose $Q(k) = P(k + b - 1)$ is true for some positive integer $k$. Since $k + b - 1 \ge b$, the hypothesis gives $P(k + b) = Q(k+1)$.

By the principle of mathematical induction, $Q(n)$ is true for every positive integer $n$. That is, $P(n + b - 1)$ is true for every $n \ge 1$, which says exactly that $P(m)$ is true for every integer $m \ge b$.
