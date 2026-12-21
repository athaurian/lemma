---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

3. Prove that if $A$ is a positive definite symmetric matrix, and if $\mathbf{u}$ and $\mathbf{v}$ are vectors in $R^n$ in column form, then
$$\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{u}^T A \mathbf{v}$$
is an inner product on $R^n$.

## Hint

Check the four axioms: symmetry, additivity and homogeneity in the first argument, and positivity with $\langle \mathbf{u}, \mathbf{u}\rangle = 0$ only for $\mathbf{u} = 0$. Symmetry uses $A^T = A$ and positivity uses that $A$ is positive definite.

## Solution

Write $\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{u}^T A\mathbf{v}$ and let $\mathbf{u}, \mathbf{v}, \mathbf{w} \in R^n$ and $k \in R$.

1. Symmetry. The number $\mathbf{u}^T A\mathbf{v}$ is a scalar, so it equals its transpose:
$$\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{u}^T A\mathbf{v} = (\mathbf{u}^T A\mathbf{v})^T = \mathbf{v}^T A^T\mathbf{u} = \mathbf{v}^T A\mathbf{u} = \langle \mathbf{v}, \mathbf{u}\rangle,$$
where $A^T = A$ was used.

2. Additivity in the first argument.
$$\langle \mathbf{u} + \mathbf{w}, \mathbf{v}\rangle = (\mathbf{u}+\mathbf{w})^T A\mathbf{v} = \mathbf{u}^T A\mathbf{v} + \mathbf{w}^T A\mathbf{v} = \langle \mathbf{u},\mathbf{v}\rangle + \langle \mathbf{w},\mathbf{v}\rangle.$$

3. Homogeneity in the first argument.
$$\langle k\mathbf{u}, \mathbf{v}\rangle = (k\mathbf{u})^T A\mathbf{v} = k(\mathbf{u}^T A\mathbf{v}) = k\langle \mathbf{u},\mathbf{v}\rangle.$$

4. Positivity. Since $A$ is positive definite, $\langle \mathbf{u}, \mathbf{u}\rangle = \mathbf{u}^T A\mathbf{u} \ge 0$ for every $\mathbf{u}$, with equality only when $\mathbf{u} = 0$.

All four inner product axioms hold, so $\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{u}^T A\mathbf{v}$ is an inner product on $R^n$.
