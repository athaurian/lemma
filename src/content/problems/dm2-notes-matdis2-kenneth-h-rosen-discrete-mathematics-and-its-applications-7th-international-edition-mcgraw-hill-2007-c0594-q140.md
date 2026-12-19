---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q140"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 140
question_label: "Exercise 13"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the relation $R$ on the finite set $A$ is represented by the matrix $M_R$. Show that the matrix that represents the symmetric closure of $R$ is $M_R \lor M_R^{t}$.

## Hint

Transposing a zero-one matrix corresponds to reversing every ordered pair.

## Solution

Let $A = \{a_1, \dots, a_n\}$. For the inverse relation $R^{-1}$ we have $(a_i, a_j) \in R^{-1}$ if and only if $(a_j, a_i) \in R$, which is true if and only if $(M_R)_{ji} = 1$, that is, $(M_R^{t})_{ij} = 1$. Hence $M_{R^{-1}} = M_R^{t}$. The symmetric closure is $R \cup R^{-1}$ and the matrix of a union is the Boolean join. Therefore

$$M_{R \cup R^{-1}} = M_R \lor M_R^{t}.$$
