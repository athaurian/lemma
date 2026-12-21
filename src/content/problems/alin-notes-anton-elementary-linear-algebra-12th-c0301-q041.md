---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q041"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 41
question_label: "4.9 Exercise 41"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

41. Use Theorem 4.9.3 to prove Theorem 4.9.4.

Theorem 4.9.4: If $A\mathbf{x} = \mathbf{b}$ is a consistent linear system of $m$ equations in $n$ unknowns, and if $A$ has rank $r$, then the general solution of the system contains $n - r$ parameters.

Theorem 4.9.3: If $A$ is an $m \times n$ matrix, then (a) $\operatorname{rank}(A)$ is the number of leading variables in the general solution of $A\mathbf{x} = \mathbf{0}$, and (b) $\operatorname{nullity}(A)$ is the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$.

## Hint

Write the general solution of a consistent system as a particular solution plus the general solution of the associated homogeneous system.

## Solution

Since $A\mathbf{x} = \mathbf{b}$ is consistent, fix one particular solution $\mathbf{x}_p$. Every solution can be written as
$$\mathbf{x} = \mathbf{x}_p + \mathbf{x}_h,$$
where $\mathbf{x}_h$ ranges over the general solution of the homogeneous system $A\mathbf{x} = \mathbf{0}$. Indeed, $A(\mathbf{x}_p + \mathbf{x}_h) = \mathbf{b} + \mathbf{0} = \mathbf{b}$, and conversely $A(\mathbf{x} - \mathbf{x}_p) = \mathbf{b} - \mathbf{b} = \mathbf{0}$.

The parameters in the general solution of $A\mathbf{x} = \mathbf{b}$ are therefore exactly the parameters in the general solution of $A\mathbf{x} = \mathbf{0}$. By Theorem 4.9.3(b) that number is $\operatorname{nullity}(A)$, and by Formula (4),
$$\operatorname{nullity}(A) = n - \operatorname{rank}(A) = n - r.$$
So the general solution of the consistent system contains $n - r$ parameters.
