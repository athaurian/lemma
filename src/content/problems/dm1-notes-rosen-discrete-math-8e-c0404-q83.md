---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q83"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 83
question_label: "5.5 #10"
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

10. Suppose that both the conditional statement $p_0 \to p_1$ and the program assertion $p_1\{S\}q$ are true. Show that $p_0\{S\}q$ also must be true.

## Hint

Unfold partial correctness: whenever the initial assertion is true and $S$ terminates, the final assertion is true.

## Solution

Assume $p_0$ holds for the input and $S$ terminates with output values.

Since $p_0 \to p_1$ is true and $p_0$ holds, $p_1$ holds for the input. Since $p_1\{S\}q$ is true and $S$ terminates, $q$ holds for the output.

This is exactly the definition of $p_0\{S\}q$, so $p_0\{S\}q$ is true.
