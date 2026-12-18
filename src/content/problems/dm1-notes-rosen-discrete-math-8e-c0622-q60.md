---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q60"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 60
question_label: "60"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

$\ast$ 60. Let $R$ be a symmetric relation. Show that $R^n$ is symmetric for all positive integers $n$.

## Hint

Induct on $n$ and use $R^{n+1} = R^n \circ R$. A pair in the composite has a witness $c$ in the middle, and both relations can be reversed.

## Solution

**Base case.** $R^1 = R$ is symmetric by hypothesis.

**Inductive step.** Assume $R^n$ is symmetric. Suppose $(a, b) \in R^{n+1} = R^n \circ R$. Then there is a $c$ with $(a, c) \in R^n$ and $(c, b) \in R$. By the inductive hypothesis $(c, a) \in R^n$, and by symmetry of $R$, $(b, c) \in R$. Hence $(b, a) \in R^n \circ R = R^{n+1}$.

By induction, $R^n$ is symmetric for every positive integer $n$.
