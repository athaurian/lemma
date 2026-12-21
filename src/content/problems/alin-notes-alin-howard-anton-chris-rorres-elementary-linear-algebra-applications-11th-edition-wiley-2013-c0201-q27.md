---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 27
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 191)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the given set with the stated operations is a vector space.

27. The set $M_{mn}$ of all $m \times n$ matrices with the usual operations of addition and scalar multiplication.

## Hint

Work entry by entry, since matrix addition and scalar multiplication act on each entry separately.

## Solution

Write $A = [a_{ij}]$, $B = [b_{ij}]$, $C = [c_{ij}]$ for $m \times n$ matrices.

- Axioms 1 and 6: $[a_{ij} + b_{ij}]$ and $[ka_{ij}]$ are again $m \times n$ matrices.
- Axioms 2 and 3: $a_{ij} + b_{ij} = b_{ij} + a_{ij}$ and $(a_{ij} + b_{ij}) + c_{ij} = a_{ij} + (b_{ij} + c_{ij})$ entrywise.
- Axiom 4: the zero matrix $[0]$ satisfies $A + 0 = A$.
- Axiom 5: the negative is $-A = [-a_{ij}]$, and $A + (-A) = 0$.
- Axioms 7-9: $k(a_{ij} + b_{ij}) = ka_{ij} + kb_{ij}$, $(k + m)a_{ij} = ka_{ij} + ma_{ij}$, and $k(ma_{ij}) = (km)a_{ij}$.
- Axiom 10: $1a_{ij} = a_{ij}$.

All ten axioms hold, so $M_{mn}$ is a vector space.
