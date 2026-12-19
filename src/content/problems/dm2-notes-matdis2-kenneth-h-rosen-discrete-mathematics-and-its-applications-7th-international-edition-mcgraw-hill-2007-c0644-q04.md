---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 4
question_label: "9.6 #4"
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

4. Is $(S, R)$ a poset if $S$ is the set of all people in the world and $(a, b) \in R$, where $a$ and $b$ are people, if

a) $a$ is no shorter than $b$?

b) $a$ weighs more than $b$?

c) $a = b$ or $a$ is a descendant of $b$?

d) $a$ and $b$ do not have a common friend?

## Hint

Compare each relation against the three poset axioms. Equality of height or weight is the typical obstruction to antisymmetry, and "more than" is the typical obstruction to reflexivity.

## Solution

a) No. It is reflexive and transitive, but not antisymmetric: two different people of equal height are each "no shorter than" the other.

b) No. Nobody weighs more than themselves, so it is not reflexive. (It is transitive and antisymmetric.)

c) Yes. It is reflexive by $a = b$ and antisymmetric, since descendant chains never reverse and the cases involving $a = b$ are immediate. It is transitive.

d) No. It is not reflexive (a person with no friends has no common friend with themselves), and it is symmetric, so antisymmetry fails whenever two different people share no common friend. It is also not transitive.
