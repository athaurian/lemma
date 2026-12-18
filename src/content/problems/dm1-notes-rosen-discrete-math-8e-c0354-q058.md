---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q058"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 58
question_label: "58"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $A$ and $B$ are square matrices with the property $AB = BA$. Show that $AB^n = B^n A$ for every positive integer $n$.

## Hint

Basis $n = 1$. In the inductive step write $AB^{k+1} = (AB^k)B$ and use $AB = BA$ to move $A$ past one $B$ at a time.

## Solution

Let $P(n)$ be the statement $AB^n = B^n A$ for a positive integer $n$.

**Basis step ($n = 1$).** $AB = BA$ is the hypothesis.

**Inductive step.** Assume $AB^k = B^k A$. Then
$$AB^{k+1} = (AB^k)B = (B^k A)B = B^k (AB) = B^k (BA) = B^{k+1} A,$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $AB^n = B^n A$ for every positive integer $n$.
