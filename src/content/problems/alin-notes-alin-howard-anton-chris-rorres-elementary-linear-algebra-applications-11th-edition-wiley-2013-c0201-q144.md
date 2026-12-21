---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 144
question_label: "30"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A: \mathbb{R}^n \to \mathbb{R}^n$ be multiplication by an invertible matrix $A$, and let $\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_n\}$ be a basis for $\mathbb{R}^n$. Prove that $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2), \ldots, T_A(\mathbf{u}_n)\}$ is also a basis for $\mathbb{R}^n$.

## Hint

Use $A\mathbf{x} = \mathbf{0} \iff \mathbf{x} = \mathbf{0}$ for invertible $A$, then count $n$ vectors.

## Solution

Suppose
$$c_1A\mathbf{u}_1 + \cdots + c_nA\mathbf{u}_n = \mathbf{0}.$$
Then $A(c_1\mathbf{u}_1 + \cdots + c_n\mathbf{u}_n) = \mathbf{0}$. Since $A$ is invertible, $c_1\mathbf{u}_1 + \cdots + c_n\mathbf{u}_n = \mathbf{0}$, and the linear independence of the $\mathbf{u}_i$ gives $c_1 = \cdots = c_n = 0$. Hence the $n$ vectors $A\mathbf{u}_1, \ldots, A\mathbf{u}_n$ are linearly independent. Being $n$ independent vectors in the $n$-dimensional space $\mathbb{R}^n$, they form a basis.
