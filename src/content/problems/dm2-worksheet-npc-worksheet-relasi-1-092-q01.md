---
id: "dm2-worksheet-npc-worksheet-relasi-1-092-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Matematika Diskret II: Worksheet Relasi 1 (Sifat-sifat Relasi dan Penutup Relasi)"
paper_slug: "dm2-worksheet-npc-worksheet-relasi-1-092"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-relasi-1-092-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/Worksheet Relasi 1 - 092.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet prints no academic year, term, or point weights. Those fields are therefore Unknown or null."
  - "The source has no answer key. The classification was checked exhaustively with Python over the finite set {1,2,3,4}."
  - "Rows 2 and 4 of the table print the identical set {(1,1),(1,2),(2,1),(2,2),(3,3),(4,4)}. Both rows are kept verbatim."
  - "The sixth row prints '2,4)' without the opening parenthesis. It is transcribed exactly as printed."
---

## Problem

Apakah masing-masing relasi pada himpunan $\{1,2,3,4\}$ berikut ini bersifat refleksif, simetri, antisimetri atau transitif?

| Relasi | Refleksif | Irrefleksif | Simetri | Antisimetri | Asimetri | Transitif |
| --- | --- | --- | --- | --- | --- | --- |
| $\{(2,2), (2,3), (2,4), (3,2), (3,3), (3,4)\}$ | | | | | | |
| $\{(1,1), (1,2), (2,1), (2,2), (3,3), (4,4)\}$ | | | | | | |
| $\{(2,4), (4,2)\}$ | | | | | | |
| $\{(1,1), (1,2), (2,1), (2,2), (3,3), (4,4)\}$ | | | | | | |
| $\{(1,1), (2,2), (3,3), (4,4)\}$ | | | | | | |
| $\{(1,3), (1,4), (2,3), 2,4), (3,1), (3,4)\}$ | | | | | | |
| $\{\}$ | | | | | | |

## Hint

Work row by row and test each relation against the definitions. One missing diagonal pair rules out reflexive, one diagonal pair rules out irreflexive, and one mismatched pair such as $(a,b)$ without $(b,a)$ rules out symmetric. For transitivity, look for a chain $(a,b),(b,c)$ whose shortcut $(a,c)$ is missing.

## Solution

Let $A = \{1,2,3,4\}$ and recall the six definitions:

- reflexive: $(a,a) \in R$ for every $a \in A$
- irreflexive: $(a,a) \notin R$ for every $a \in A$
- symmetric: $(a,b) \in R \Rightarrow (b,a) \in R$
- antisymmetric: $(a,b) \in R$ and $(b,a) \in R \Rightarrow a = b$
- asymmetric: $(a,b) \in R \Rightarrow (b,a) \notin R$
- transitive: $(a,b) \in R$ and $(b,c) \in R \Rightarrow (a,c) \in R$

The completed table is:

| Relasi | Refleksif | Irrefleksif | Simetri | Antisimetri | Asimetri | Transitif |
| --- | --- | --- | --- | --- | --- | --- |
| $\{(2,2), (2,3), (2,4), (3,2), (3,3), (3,4)\}$ | No | No | No | No | No | Yes |
| $\{(1,1), (1,2), (2,1), (2,2), (3,3), (4,4)\}$ | Yes | No | Yes | No | No | Yes |
| $\{(2,4), (4,2)\}$ | No | Yes | Yes | No | No | No |
| $\{(1,1), (1,2), (2,1), (2,2), (3,3), (4,4)\}$ | Yes | No | Yes | No | No | Yes |
| $\{(1,1), (2,2), (3,3), (4,4)\}$ | Yes | No | Yes | Yes | No | Yes |
| $\{(1,3), (1,4), (2,3), (2,4), (3,1), (3,4)\}$ | No | Yes | No | No | No | No |
| $\{\}$ | No | Yes | Yes | Yes | Yes | Yes |

Row-by-row reasoning:

1. $(1,1) \notin R$ rules out reflexive, and $(2,2) \in R$ rules out irreflexive. $(2,4) \in R$ without $(4,2)$ rules out symmetric. $(2,3)$ and $(3,2)$ are both present with $2 \neq 3$, which rules out antisymmetric and asymmetric. Finally $R \circ R = R$, so the relation is transitive.

2. All four diagonal pairs are present, so it is reflexive, and $(1,1) \in R$ rules out irreflexive. The only non-diagonal pairs are $(1,2)$ and $(2,1)$, so it is symmetric, while their presence rules out antisymmetric and asymmetric. $R \circ R = R$, so it is transitive.

3. With no diagonal pair it is irreflexive, and $(2,2) \notin R$ rules out reflexive. $(2,4)$ and $(4,2)$ mirror each other, so it is symmetric, and the same pair rules out antisymmetric and asymmetric. $(2,4),(4,2) \in R$ but $(2,2) \notin R$, so it is not transitive.

4. This is the same set as row 2, so it gets the same answers.

5. The relation is exactly the diagonal, so it is reflexive (every $(a,a)$ is present), symmetric, and antisymmetric (the only pairs are $(a,a)$). $(1,1) \in R$ rules out irreflexive and asymmetric. $R \circ R = R$, so it is transitive.

6. With no diagonal pair it is irreflexive, and $(1,1) \notin R$ rules out reflexive. $(1,4) \in R$ without $(4,1)$ rules out symmetric. $(1,3)$ and $(3,1)$ are both present with $1 \neq 3$, which rules out antisymmetric and asymmetric. $(1,3),(3,1) \in R$ but $(1,1) \notin R$, so it is not transitive.

7. On a nonempty set the empty relation is not reflexive since $(1,1) \notin R$. Every universal implication is vacuously true, so reflexive is the only property it lacks.
