---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q59
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 59
question_label: Exercise 59
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q61
---

## Problem

Suppose that the relation $R$ is irreflexive. Is $R^2$ necessarily irreflexive? Give a reason for your answer.

## Hint

$(a,a) \in R^2$ needs only some $b$ with $(a,b) \in R$ and $(b,a) \in R$, not the loop $(a,a)$.

## Solution

No. Take $A = \{1,2\}$ and $R = \{(1,2), (2,1)\}$. $R$ is irreflexive, but $(1,2) \in R$ and $(2,1) \in R$ give $(1,1) \in R^2$ (and $(2,2) \in R^2$ as well). So $R^2$ need not be irreflexive.