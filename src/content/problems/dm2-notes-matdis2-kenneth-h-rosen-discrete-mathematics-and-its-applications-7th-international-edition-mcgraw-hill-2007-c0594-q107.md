---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q107"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 107
question_label: "Exercise 16"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be a relation on a set $A$ with $n$ elements. If there are $k$ nonzero entries in $M_R$, the matrix representing $R$, how many nonzero entries are there in $M_{R^{-1}}$, the matrix representing $R^{-1}$, the inverse of $R$?

## Hint

The matrix of the inverse relation is the transpose of the matrix of the relation.

## Solution

$M_{R^{-1}} = M_R^{T}$, and transposing only moves entries to mirrored positions, so it preserves the number of nonzero entries. Therefore $M_{R^{-1}}$ has $k$ nonzero entries.
