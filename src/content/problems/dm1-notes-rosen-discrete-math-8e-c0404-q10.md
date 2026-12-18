---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 10
question_label: "5.3 #59"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)"
rubric_files: []
has_diagram: false
---

## Problem

59. Use strong induction to prove that a function $F$ defined by specifying $F(0)$ and a rule for obtaining $F(n+1)$ from the values $F(k)$ for $k = 0, 1, 2, \dots, n$ is well defined.

## Hint

Let $P(n)$ be the statement that $F(n)$ is well defined, and assume $P(0), P(1), \dots, P(n)$ to establish $P(n+1)$.

## Solution

Let $P(n)$ be the statement "the value $F(n)$ is well defined".

**Basis step.** $F(0)$ is given explicitly, so $P(0)$ holds.

**Inductive step.** Assume $P(k)$ for all $k \le n$, that is, $F(0), F(1), \dots, F(n)$ are each well defined. The rule obtains $F(n+1)$ from these values, and a rule assigns exactly one output to each input, so $F(n+1)$ is well defined and $P(n+1)$ holds.

By strong induction, $F(n)$ is well defined for every $n \ge 0$.
