---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 52
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the solution vectors of a consistent nonhomogeneous system of $m$ linear equations in $n$ unknowns do not form a subspace of $\mathbb{R}^n$.

## Hint

Test closure under scalar multiplication with a solution $\mathbf{x}$ and the scalar 2.

## Solution

Let $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \neq \mathbf{0}$ be consistent, and let $\mathbf{x}$ be a solution. Then
$$A(2\mathbf{x}) = 2A\mathbf{x} = 2\mathbf{b} \neq \mathbf{b},$$
so $2\mathbf{x}$ is not a solution and the solution set is not closed under scalar multiplication. It also is not closed under addition, since $A(\mathbf{x} + \mathbf{y}) = 2\mathbf{b}$ for two solutions, and it does not contain the zero vector, since $A\mathbf{0} = \mathbf{0} \neq \mathbf{b}$. Hence the solution set is not a subspace of $\mathbb{R}^n$.
