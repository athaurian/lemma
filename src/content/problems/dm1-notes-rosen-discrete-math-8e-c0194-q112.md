---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q112"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 112
question_label: "2.6 #23"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 218)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Suppose that $A$ is an $n \times n$ matrix where $n$ is a positive integer. Show that $A + A^t$ is symmetric.

## Hint

Take the transpose of $A + A^t$ and use $(A + B)^t = A^t + B^t$ and $(A^t)^t = A$.

## Solution

$$
(A + A^t)^t = A^t + (A^t)^t = A^t + A = A + A^t.
$$

Since the matrix equals its transpose, it is symmetric.
