---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 9
question_label: "5.3 #58"
points: null
language: "en"
topics:
  - "mathematical-induction"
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

58. Use mathematical induction to prove that a function $F$ defined by specifying $F(0)$ and a rule for obtaining $F(n+1)$ from $F(n)$ is well defined.

## Hint

Let $P(n)$ be the statement that $F(n)$ is well defined, and check both existence and uniqueness of each value.

## Solution

Let $P(n)$ be the statement "the value $F(n)$ is well defined".

**Basis step.** $F(0)$ is specified explicitly, so it has exactly one value, and $P(0)$ holds.

**Inductive step.** Assume $P(n)$, so $F(n)$ is a single well-defined value. The rule obtains $F(n+1)$ from $F(n)$, and a rule assigns exactly one output to each input, so $F(n+1)$ is defined and has exactly one value. Hence $P(n+1)$ holds.

By mathematical induction, $F(n)$ is well defined for every $n \ge 0$.
