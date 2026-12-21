---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

14. Prove: If $\langle \mathbf{u}, \mathbf{v}\rangle_1$ and $\langle \mathbf{u}, \mathbf{v}\rangle_2$ are two inner products on a vector space $V$, then the quantity $\langle \mathbf{u}, \mathbf{v}\rangle = \langle \mathbf{u}, \mathbf{v}\rangle_1 + \langle \mathbf{u}, \mathbf{v}\rangle_2$ is also an inner product.

## Hint

Check the four inner product axioms term by term, using that each summand satisfies them.

## Solution

Let $\langle \mathbf{u}, \mathbf{v}\rangle = \langle \mathbf{u}, \mathbf{v}\rangle_1 + \langle \mathbf{u}, \mathbf{v}\rangle_2$.
- Positivity: $\langle \mathbf{u}, \mathbf{u}\rangle = \langle \mathbf{u}, \mathbf{u}\rangle_1 + \langle \mathbf{u}, \mathbf{u}\rangle_2 \ge 0$, and it is $0$ exactly when both summands are $0$, that is, when $\mathbf{u} = \mathbf{0}$.
- Symmetry: $\langle \mathbf{u}, \mathbf{v}\rangle = \langle \mathbf{v}, \mathbf{u}\rangle_1 + \langle \mathbf{v}, \mathbf{u}\rangle_2 = \langle \mathbf{v}, \mathbf{u}\rangle$.
- Additivity and homogeneity: each summand is linear in each argument, so the sum is too.
Thus the sum satisfies all the inner product axioms.
