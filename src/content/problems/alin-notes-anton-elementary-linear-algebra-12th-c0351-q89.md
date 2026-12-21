---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 89
question_label: "6.1 Exercise 46"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The definition of a complex vector space was given in the first margin note in Section 4.1. The definition of a complex inner product on a complex vector space $V$ is identical to that in Definition 1 except that scalars are allowed to be complex numbers, and Axiom 1 is replaced by $\langle u, v\rangle = \overline{\langle v, u\rangle}$. The remaining axioms are unchanged. A complex vector space with a complex inner product is called a complex inner product space. Prove that if $V$ is a complex inner product space, then $\langle u, kv\rangle = \overline{k}\langle u, v\rangle$.

## Hint

Apply the conjugate-symmetry axiom to $\langle kv,u\rangle$, then use homogeneity.

## Solution

By conjugate symmetry and homogeneity,

$$\langle u,kv\rangle = \overline{\langle kv,u\rangle} = \overline{k\langle v,u\rangle} = \overline{k}\,\overline{\langle v,u\rangle} = \overline{k}\langle u,v\rangle.$$
