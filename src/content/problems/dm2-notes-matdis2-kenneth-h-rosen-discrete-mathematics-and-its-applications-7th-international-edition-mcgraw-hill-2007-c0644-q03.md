---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 3
question_label: "9.6 #3"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. Is $(S, R)$ a poset if $S$ is the set of all people in the world and $(a, b) \in R$, where $a$ and $b$ are people, if

a) $a$ is taller than $b$?

b) $a$ is not taller than $b$?

c) $a = b$ or $a$ is an ancestor of $b$?

d) $a$ and $b$ have a common friend?

## Hint

A poset must be reflexive, antisymmetric, and transitive. For antisymmetry, look for two different people who are related in both directions, and for reflexivity, ask whether a person is related to themselves.

## Solution

a) No. Nobody is taller than themselves, so the relation is not reflexive. It is antisymmetric and transitive.

b) No. It is reflexive and transitive, but not antisymmetric: two different people of the same height are each "not taller than" the other.

c) Yes. It is reflexive by the clause $a = b$. It is antisymmetric: if $a$ is an ancestor of $b$ then $b$ cannot be an ancestor of $a$, and the remaining cases force $a = b$. It is transitive: a chain of ancestry is ancestry, and inserting equal people changes nothing.

d) No. It is symmetric, not antisymmetric (a common friend is shared), and it is not reflexive: a person with no friends has no common friend with themselves. It is not transitive either.
