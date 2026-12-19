---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q22
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 22
question_label: Exercise 22
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q22
---

## Problem

Must an asymmetric relation also be antisymmetric? Must an antisymmetric relation be asymmetric? Give reasons for your answers.

## Hint

Compare the definitions: asymmetry forbids $(a,b)$ and $(b,a)$ together for all $a, b$, while antisymmetry only forbids it for $a \ne b$.

## Solution

An asymmetric relation is always antisymmetric. Asymmetry says that $(a,b) \in R$ implies $(b,a) \notin R$. If $(a,b)$ and $(b,a)$ were both in $R$, this would be violated, so the antecedent of the antisymmetry condition, $(a,b) \in R$ and $(b,a) \in R$, is never true, and antisymmetry holds vacuously.

An antisymmetric relation need not be asymmetric. The diagonal relation $R = \{(1,1)\}$ on $\{1,2\}$ is antisymmetric (the only two-way pair is $(1,1)$, and $1 = 1$) but not asymmetric, because $(1,1) \in R$ while $(1,1)$ is also in $R$ in the reverse direction. The two notions differ exactly on diagonal pairs.