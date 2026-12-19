---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q56"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 56
question_label: "Exercise 56"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q56-q56.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation on the set $\{1, 2, 3, 4, 5\}$ containing the ordered pairs $(1,1), (1,2), (1,3), (2,3), (2,4), (3,1), (3,4), (3,5), (4,2), (4,5), (5,1), (5,2)$, and $(5,4)$. Find

a) $R^2$.
b) $R^3$.
c) $R^4$.
d) $R^5$.

## Hint

Compose the relation with itself repeatedly: $(a,c) \in R^{n+1}$ exactly when $(a,b) \in R^n$ and $(b,c) \in R$ for some $b$.

## Solution

a) $R^2 = R \circ R = \{(1,1), (1,2), (1,3), (1,4), (1,5), (2,1), (2,2), (2,4), (2,5), (3,1), (3,2), (3,3), (3,4), (3,5), (4,1), (4,2), (4,3), (4,4), (5,1), (5,2), (5,3), (5,4), (5,5)\}$, that is, all 25 pairs of $\{1,\dots,5\}^2$ except $(2,3)$ and $(4,5)$.

b) $R^3 = R^2 \circ R = \{1,2,3,4,5\} \times \{1,2,3,4,5\}$, the universal relation on the set.

c) Once $R^3$ is universal, so is every higher power, because a universal relation composed with any nonempty relation stays universal. Hence $R^4$ is universal.

d) $R^5$ is universal.