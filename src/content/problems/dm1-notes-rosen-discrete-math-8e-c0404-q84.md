---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q84"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 84
question_label: "5.5 #11"
points: null
language: "en"
topics:
  - "proof-methods"
  - "inference-rules"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
---

## Problem

11. Suppose that both the program assertion $p\{S\}q_0$ and the conditional statement $q_0 \to q_1$ are true. Show that $p\{S\}q_1$ also must be true.

## Hint

Chain the two guarantees: $p$ before $S$ gives $q_0$ after $S$, and $q_0$ implies $q_1$.

## Solution

Assume $p$ holds for the input and $S$ terminates with output values.

Since $p\{S\}q_0$ is true, $q_0$ holds for the output. Since $q_0 \to q_1$ is true, $q_1$ holds for the output.

This is exactly the definition of $p\{S\}q_1$, so $p\{S\}q_1$ is true.
