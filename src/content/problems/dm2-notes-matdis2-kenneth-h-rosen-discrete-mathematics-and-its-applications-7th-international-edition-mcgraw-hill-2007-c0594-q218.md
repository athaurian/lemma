---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q218
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 218
question_label: Exercise 56
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q56
---
## Problem

Suppose that $R_1$ and $R_2$ are equivalence relations on the set $S$. Determine whether each of these combinations of $R_1$ and $R_2$ must be an equivalence relation.

a) $R_1 \cup R_2$

b) $R_1 \cap R_2$

c) $R_1 \oplus R_2$

## Hint

Intersections of equivalence relations are well behaved. For unions and symmetric differences look for a small counterexample on $\{1, 2, 3\}$.

## Solution

a) Not necessarily. On $S = \{1, 2, 3\}$ take
$R_1 = \{(1,1), (1,2), (2,1), (2,2), (3,3)\}$ and
$R_2 = \{(1,1), (2,2), (2,3), (3,2), (3,3)\}$.
Then $R_1 \cup R_2$ contains $(1, 2)$ and $(2, 3)$ but not $(1, 3)$, so it is not transitive.

b) Yes, it must be. It is reflexive since $(x, x)$ is in both, symmetric since both are, and transitive since if $(x, y), (y, z) \in R_1 \cap R_2$ then $(x, z) \in R_1$ and $(x, z) \in R_2$.

c) Not necessarily. With the $R_1, R_2$ of part (a), $(1,1)$ is in both relations, hence not in $R_1 \oplus R_2$, so $R_1 \oplus R_2$ is not reflexive.
