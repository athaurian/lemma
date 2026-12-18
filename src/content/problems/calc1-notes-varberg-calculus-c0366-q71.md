---
id: "calc1-notes-varberg-calculus-c0366-q71"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 33
question_label: "6.7 Exercise 33"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q71.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
references:
  - kind: problem
    id: calc1-notes-varberg-calculus-c0366-q39
has_diagram: false
has_illegible: false
---

## Problem

If $X$ is a discrete random variable then the CDF is a step function. By considering values of $x$ less than zero, between 0 and 1, etc., find and graph the CDF for the random variable $X$ in Problem 1.

## Hint

Cumulate the probabilities of Problem 1: $F$ jumps by $p_i$ at each value $x_i$.

## Solution

For Problem 1 the distribution is $P(X=0)=0.80$, $P(X=1)=0.10$, $P(X=2)=0.05$, $P(X=3)=0.05$. Cumulating,
$$F(x) = \begin{cases} 0, & x < 0 \\ 0.80, & 0 \le x < 1 \\ 0.90, & 1 \le x < 2 \\ 0.95, & 2 \le x < 3 \\ 1, & x \ge 3 \end{cases}$$
The graph is a step function: flat on each interval and jumping at $x = 0, 1, 2, 3$ by $0.80$, $0.10$, $0.05$, $0.05$; each jump equals $P(X = x_i)$.
