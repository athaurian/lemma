---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

Verify Axioms 3, 7, 8, and 9 for the vector space given in Example 4.

## Hint

Example 4 is $M_{22}$ with the usual matrix operations. Work entry by entry.

## Solution

Example 4 is the space $M_{22}$ of $2 \times 2$ matrices with the usual operations. Write $\mathbf{u} = [u_{ij}]$, $\mathbf{v} = [v_{ij}]$, $\mathbf{w} = [w_{ij}]$, and compare entries.

Axiom 3: $\big((\mathbf{u} + \mathbf{v}) + \mathbf{w}\big)_{ij} = (u_{ij} + v_{ij}) + w_{ij} = u_{ij} + (v_{ij} + w_{ij}) = \big(\mathbf{u} + (\mathbf{v} + \mathbf{w})\big)_{ij}$ by associativity of real addition.

Axiom 7: $\big(k(\mathbf{u} + \mathbf{v})\big)_{ij} = k(u_{ij} + v_{ij}) = ku_{ij} + kv_{ij} = (k\mathbf{u} + k\mathbf{v})_{ij}$.

Axiom 8: $\big((k + m)\mathbf{u}\big)_{ij} = (k + m)u_{ij} = ku_{ij} + mu_{ij} = (k\mathbf{u} + m\mathbf{u})_{ij}$.

Axiom 9: $\big(k(m\mathbf{u})\big)_{ij} = k(mu_{ij}) = (km)u_{ij} = \big((km)\mathbf{u}\big)_{ij}$.

Since the entries agree in each case, the matrix equalities hold.
