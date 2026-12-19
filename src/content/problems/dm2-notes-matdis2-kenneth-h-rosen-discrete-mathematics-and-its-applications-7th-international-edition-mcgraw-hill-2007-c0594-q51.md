---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q51
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 51
question_label: Exercise 51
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
- dm1-notes-rosen-discrete-math-8e-c0622-q53
---

## Problem

Show that the relation $R$ on a set $A$ is symmetric if and only if $R = R^{-1}$, where $R^{-1}$ is the inverse relation.

## Hint

Unfold $(a,b) \in R^{-1} \iff (b,a) \in R$ and apply the symmetry condition in each direction.

## Solution

Suppose first that $R$ is symmetric. For any pair $(a,b)$:

$$(a,b) \in R^{-1} \iff (b,a) \in R \iff (a,b) \in R,$$

where the last step uses symmetry. Hence $R^{-1} = R$.

Conversely, suppose $R = R^{-1}$. If $(a,b) \in R$, then $(a,b) \in R^{-1}$, which means $(b,a) \in R$. Hence $R$ is symmetric.