---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 41
question_label: "4.5 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q41.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be the space spanned by $\mathbf{v}_1 = \cos^2 x$, $\mathbf{v}_2 = \sin^2 x$, $\mathbf{v}_3 = \cos 2x$.

a. Show that $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is not a basis for $V$.

b. Find a basis for $V$.

## Hint

Use the identity $\cos 2x = \cos^2 x - \sin^2 x$.

## Solution

**a.** The identity $\cos 2x = \cos^2 x - \sin^2 x$ shows that $\mathbf{v}_3 = \mathbf{v}_1 - \mathbf{v}_2$. Thus $S$ is linearly dependent and cannot be a basis.

**b.** $\{\cos^2 x, \sin^2 x\}$ is a basis for $V$. These two functions span $V$ (since $\cos 2x$ is a combination of them) and are linearly independent: if $a\cos^2 x + b\sin^2 x = 0$ for all $x$, then $x = 0$ gives $a = 0$ and $x = \pi/2$ gives $b = 0$.
