---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

46. A square matrix $A$ is said to be *idempotent* if $A^2=A$.

(a) Show that if $A$ is idempotent, then so is $I-A$.
(b) Show that if $A$ is idempotent, then $2A-I$ is invertible and is its own inverse.

## Hint

Expand the squares using $A^2=A$.

## Solution

(a) $(I-A)^2=I-2A+A^2=I-2A+A=I-A$, so $I-A$ is idempotent.

(b) $(2A-I)^2=4A^2-4A+I=4A-4A+I=I$. Hence $2A-I$ is invertible and $(2A-I)^{-1}=2A-I$.
