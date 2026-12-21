---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 131
question_label: "27"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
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

The set $M_{mn}$ of all $m \times n$ matrices with the usual operations of addition and scalar multiplication.

## Hint

Reduce each axiom to the corresponding property of real numbers applied entrywise.

## Solution

Let $A, B, C \in M_{mn}$ and let $k, m$ be scalars. Write $A = [a_{ij}]$.

Closure (Axioms 1 and 6): $A + B = [a_{ij} + b_{ij}]$ and $kA = [ka_{ij}]$ are again $m \times n$ matrices.

Axiom 2: $[a_{ij} + b_{ij}] = [b_{ij} + a_{ij}]$.

Axiom 3: $[(a_{ij} + b_{ij}) + c_{ij}] = [a_{ij} + (b_{ij} + c_{ij})]$.

Axiom 4: the zero matrix $O$ with all entries $0$.

Axiom 5: $-A = [-a_{ij}]$.

Axiom 7: $[k(a_{ij} + b_{ij})] = [ka_{ij}] + [kb_{ij}]$.

Axiom 8: $[(k + m)a_{ij}] = [ka_{ij}] + [ma_{ij}]$.

Axiom 9: $[k(ma_{ij})] = [(km)a_{ij}]$.

Axiom 10: $[1 \cdot a_{ij}] = [a_{ij}]$.

Each axiom holds entrywise by a property of real numbers, so $M_{mn}$ is a vector space.
