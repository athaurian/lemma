---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q142"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 142
question_label: "Exercise 15"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

When is it possible to define the “irreflexive closure” of a relation $R$, that is, a relation that contains $R$, is irreflexive, and is contained in every irreflexive relation that contains $R$?

## Hint

An irreflexive relation cannot contain a pair $(a, a)$.

## Solution

It is possible exactly when $R$ is irreflexive, and then the closure is $R$ itself.

- If $R$ is irreflexive, then $R$ is irreflexive and contains $R$, and it is contained in every irreflexive relation that contains $R$. Therefore $R$ is the irreflexive closure.
- If $R$ is not irreflexive, it contains a pair $(a, a)$. Then no irreflexive relation contains $R$.

The intersection of the empty family of candidates is the universal relation on a nonempty set, which is not irreflexive.

Therefore no irreflexive closure exists in this case either.
