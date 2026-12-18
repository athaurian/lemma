---
id: "calc1-notes-varberg-calculus-c0366-q72"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 34
question_label: "6.7 Exercise 34"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q72.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
references:
  - kind: problem
    id: calc1-notes-varberg-calculus-c0366-q40
has_diagram: false
has_illegible: false
---

## Problem

Find and graph the CDF of the random variable $X$ in Problem 2.

## Hint

Cumulate the probabilities of Problem 2.

## Solution

For Problem 2, $P(X=0)=0.70$, $P(X=1)=0.15$, $P(X=2)=0.05$, $P(X=3)=0.05$, $P(X=4)=0.05$. Cumulating,
$$F(x) = \begin{cases} 0, & x < 0 \\ 0.70, & 0 \le x < 1 \\ 0.85, & 1 \le x < 2 \\ 0.90, & 2 \le x < 3 \\ 0.95, & 3 \le x < 4 \\ 1, & x \ge 4 \end{cases}$$
The graph is a step function with jumps of $0.70$, $0.15$, $0.05$, $0.05$, $0.05$ at $x = 0, 1, 2, 3, 4$.
