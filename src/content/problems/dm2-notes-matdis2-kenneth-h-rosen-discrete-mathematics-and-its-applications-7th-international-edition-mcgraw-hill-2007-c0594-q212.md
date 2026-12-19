---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q212
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 212
question_label: Exercise 50
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q50
---
## Problem

Show that the partition of the set of people living in the United States consisting of subsets of people living in the same county (or parish) and same state is a refinement of the partition consisting of subsets of people living in the same state.

## Hint

Living in the same county and state implies living in the same state.

## Solution

Let $P_1$ be the county-and-state partition and $P_2$ the state partition. If two people lie in the same block of $P_1$, they live in the same county and the same state, hence certainly in the same state, so they lie in the same block of $P_2$.

Therefore every block of $P_1$ is a subset of a block of $P_2$, which means $P_1$ is a refinement of $P_2$.
