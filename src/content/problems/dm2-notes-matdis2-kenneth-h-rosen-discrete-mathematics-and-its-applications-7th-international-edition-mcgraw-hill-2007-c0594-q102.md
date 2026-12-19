---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q102"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 102
question_label: "Exercise 11"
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

How can the matrix for $\overline{R}$, the complement of the relation $R$, be found from the matrix representing $R$, when $R$ is a relation on a finite set $A$?

## Hint

A pair belongs to the complement exactly when it does not belong to $R$.

## Solution

By definition, $(a, b) \in \overline{R}$ exactly when $(a, b) \notin R$. Hence the entry in row $a$, column $b$ of $M_{\overline{R}}$ is the opposite of the corresponding entry of $M_R$: replace every $0$ by $1$ and every $1$ by $0$. Equivalently, $M_{\overline{R}} = J - M_R$, where $J$ is the all-ones matrix of the same size as $M_R$.
