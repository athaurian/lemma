---
id: "dm2-preclass-quiz-07-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 07 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-07"
question_number: 5
question_label: "5"
points: 15
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "R1: Refleksif; Antisimetri; Transitif"
  - "R2: Antisimetri; Transitif"
  - "R3: Irefleksif; Antisimetri; Asimetri"
  - "R4: Simetri"
  - "R5: Refleksif; Simetri; Antisimetri; Transitif"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 12)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 13)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "Five relations, each with the same six property checkboxes. The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "The source draws every formula as vector outlines with no text layer. Formulas were transcribed from 300 DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Pilih semua sifat yang dimiliki oleh setiap relasi pada himpunan $A = \{1, 2, 3, 4, 5\}$ berikut.

**1.** $R_1 = \{(1,1), (2,1), (2,2), (3,3), (4,3), (4,4), (4,5), (5,5)\}$

Sifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

**2.** $R_2 = \{(1,4), (2,1), (2,2), (2,4), (3,3), (5,1), (5,4)\}$

Sifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

**3.** $R_3 = \{(x,y) \in A \times A \mid 2x = y - 1 \lor 2x = y\}$

Sifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

**4.** $R_4 = \{(x,y) \in A \times A \mid x + y > 5\}$

Sifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

**5.** $R_5 = \{(x,y) \in A \times A \mid x = \lfloor y \rfloor\}$

Sifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

## Hint

Expand each set-builder definition into explicit pairs on $A$ (for $R_5$, $y \in A$ is an integer, so $\lfloor y \rfloor = y$), then test the six properties on the pair list. A single missing loop kills reflexivity, a single loop kills irreflexivity and asymmetry, and a single missing shortcut kills transitivity.

## Solution

**1.** $R_1 = \{(1,1), (2,1), (2,2), (3,3), (4,3), (4,4), (4,5), (5,5)\}$. Every $(x,x)$ is present, so it is **reflexive** (hence not irreflexive). There is no two-way pair between distinct elements, so it is **antisymmetric** (but not asymmetric, because of the loops). Every composition stays inside: $(2,1)$ and $(1,1)$ give $(2,1)$, $(4,3)$ and $(3,3)$ give $(4,3)$, and $(4,5)$ with $(5,5)$ gives $(4,5)$. It is **transitive**. Not symmetric, since $(2,1) \in R_1$ but $(1,2) \notin R_1$.

**2.** $R_2 = \{(1,4), (2,1), (2,2), (2,4), (3,3), (5,1), (5,4)\}$. It has loops but misses $(1,1)$, so it is neither reflexive nor irreflexive. No two-way pair between distinct elements, so it is **antisymmetric**, and not asymmetric because of the loops. It is **transitive**: the only chains are $(2,1)(1,4) \to (2,4)$ and $(5,1)(1,4) \to (5,4)$, both present. Not symmetric, since $(1,4) \in R_2$ but $(4,1) \notin R_2$.

**3.** $R_3 = \{(1,2), (1,3), (2,4), (2,5)\}$ (from $y = 2x$ and $y = 2x + 1$). It has no loops, so it is **irreflexive** and not reflexive. No two-way pair, so it is **antisymmetric** and **asymmetric**. It is not transitive: $(1,2)$ and $(2,4)$ are in $R_3$ but $(1,4)$ is not (same for $(1,2)$ and $(2,5)$, since $(1,5) \notin R_3$).

**4.** $R_4 = \{(x,y) \mid x + y > 5\}$. It is **symmetric**, since $x + y = y + x$. It is neither reflexive ($(1,1) \notin R_4$) nor irreflexive ($(3,3) \in R_4$). It is not antisymmetric and not asymmetric, because $(1,5)$ and $(5,1)$ both belong. It is not transitive: $(1,5)$ and $(5,1)$ are in $R_4$ but $(1,1)$ is not.

**5.** $R_5 = \{(x,y) \mid x = \lfloor y \rfloor\}$. Since $y \in A$ is an integer, $\lfloor y \rfloor = y$, so $R_5 = \{(1,1), (2,2), (3,3), (4,4), (5,5)\}$ is the identity relation. It is **reflexive**, **symmetric**, **antisymmetric** and **transitive**. It is not irreflexive and not asymmetric, because every $(x,x)$ belongs.

## Rubric Notes

Point weight printed in the source: 15.00, attempt scored 15.00/15.00 (Question 5, state Correct). Each relation is marked 1.00 out of 1.00.

Official correct answers, per relation:

1. Refleksif, Antisimetri, Transitif
2. Antisimetri, Transitif
3. Irefleksif, Antisimetri, Asimetri
4. Simetri
5. Refleksif, Simetri, Antisimetri, Transitif

All six properties were re-checked with Python for each relation, and the verdicts match the review.
