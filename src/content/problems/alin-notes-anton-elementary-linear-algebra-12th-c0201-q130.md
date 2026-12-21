---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 130
question_label: "26"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the given set with the stated operations is a vector space.

The set $\mathbb{R}^\infty$ of all infinite sequences of real numbers with the operations of addition and scalar multiplication given in Example 3.

## Hint

Work componentwise: each operation is just the corresponding operation on the sequence of real numbers, and the axioms follow component by component from those of $\mathbb{R}$.

## Solution

Let $\mathbf{u} = (u_1, u_2, \ldots)$, $\mathbf{v} = (v_1, v_2, \ldots)$, $\mathbf{w} = (w_1, w_2, \ldots)$.

Closure (Axioms 1 and 6): $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ are again infinite sequences of real numbers.

Axiom 2: $\mathbf{u} + \mathbf{v} = (u_n + v_n)_{n=1}^{\infty} = (v_n + u_n)_{n=1}^{\infty} = \mathbf{v} + \mathbf{u}$.

Axiom 3: componentwise associativity of real addition.

Axiom 4: the zero vector is $\mathbf{0} = (0, 0, \ldots)$.

Axiom 5: $-\mathbf{u} = (-u_1, -u_2, \ldots)$.

Axioms 7-10 follow componentwise from the corresponding properties of real numbers, for example $k(\mathbf{u} + \mathbf{v}) = (k(u_n + v_n))_n = (ku_n + kv_n)_n = k\mathbf{u} + k\mathbf{v}$.

Hence $\mathbb{R}^\infty$ is a vector space.
