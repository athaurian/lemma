---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 204
question_label: "TF(d)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

TF. Determine whether the statement is true or false, and justify your answer.

The span of a nonempty set $S$ of vectors in $V$ is the smallest subspace of $V$ that contains $S$.

## Hint

The span is a subspace containing $S$, and every subspace containing $S$ must contain all linear combinations of its vectors.

## Solution

**True.** The span of $S$ is closed under addition and scalar multiplication (Theorem 4.3.1), so it is a subspace containing $S$. Any subspace containing $S$ must contain every linear combination of vectors of $S$, hence contains the span. So the span is the smallest such subspace.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): True
