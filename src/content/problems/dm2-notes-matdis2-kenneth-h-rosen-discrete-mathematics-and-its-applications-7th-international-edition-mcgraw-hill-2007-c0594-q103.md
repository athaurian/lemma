---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q103"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 103
question_label: "Exercise 12"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 617 / book p. 596)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How can the matrix for $R^{-1}$, the inverse of the relation $R$, be found from the matrix representing $R$, when $R$ is a relation on a finite set $A$?

## Hint

The inverse relation swaps the two coordinates of every pair.

## Solution

$(a, b) \in R^{-1}$ exactly when $(b, a) \in R$, so the entry in row $a$, column $b$ of $M_{R^{-1}}$ equals the entry in row $b$, column $a$ of $M_R$. Therefore $M_{R^{-1}}$ is the transpose $M_R^{T}$ of $M_R$: interchange the rows and columns of the matrix.
