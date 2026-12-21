---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 150
question_label: "8.2 Exercise 46"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Use the definition of $T_3 \circ T_2 \circ T_1$ given by Formula (6) to prove that

a. $T_3 \circ T_2 \circ T_1$ is a linear transformation.

b. $T_3 \circ T_2 \circ T_1 = (T_3 \circ T_2) \circ T_1$.

c. $T_3 \circ T_2 \circ T_1 = T_3 \circ (T_2 \circ T_1)$.

## Hint

Formula (6) defines $(T_3 \circ T_2 \circ T_1)(\mathbf{u}) = T_3(T_2(T_1(\mathbf{u})))$. Use the linearity of each factor.

## Solution

Throughout, $T_1 : U \to V$, $T_2 : V \to W$, $T_3 : W \to Y$ are linear and $(T_3 \circ T_2 \circ T_1)(\mathbf{u}) = T_3(T_2(T_1(\mathbf{u})))$.

**a.** For vectors $\mathbf{u}, \mathbf{v}$ and scalar $k$,
$$(T_3 \circ T_2 \circ T_1)(\mathbf{u}+\mathbf{v}) = T_3(T_2(T_1(\mathbf{u}+\mathbf{v}))) = T_3(T_2(T_1(\mathbf{u})+T_1(\mathbf{v}))) = \cdots = (T_3 \circ T_2 \circ T_1)(\mathbf{u}) + (T_3 \circ T_2 \circ T_1)(\mathbf{v}),$$
applying linearity of $T_1$, then $T_2$, then $T_3$. Similarly,
$$(T_3 \circ T_2 \circ T_1)(k\mathbf{u}) = T_3(T_2(kT_1(\mathbf{u}))) = k\,T_3(T_2(T_1(\mathbf{u}))).$$

**b.** $((T_3 \circ T_2) \circ T_1)(\mathbf{u}) = (T_3 \circ T_2)(T_1(\mathbf{u})) = T_3(T_2(T_1(\mathbf{u})))$.

**c.** $(T_3 \circ (T_2 \circ T_1))(\mathbf{u}) = T_3((T_2 \circ T_1)(\mathbf{u})) = T_3(T_2(T_1(\mathbf{u})))$.

All three expressions agree for every $\mathbf{u}$, so the compositions are equal.
