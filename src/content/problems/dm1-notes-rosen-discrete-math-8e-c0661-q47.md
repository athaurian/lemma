---
id: dm1-notes-rosen-discrete-math-8e-c0661-q47
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 47
question_label: Exercise 47
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
- equivalence-relations
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q47.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q209
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q209
---

## Problem

List the ordered pairs in the equivalence relations produced by these partitions of $\{0, 1, 2, 3, 4, 5\}$.

a) $\{0\}, \{1, 2\}, \{3, 4, 5\}$

b) $\{0, 1\}, \{2, 3\}, \{4, 5\}$

c) $\{0, 1, 2\}, \{3, 4, 5\}$

d) $\{0\}, \{1\}, \{2\}, \{3\}, \{4\}, \{5\}$

## Hint

For a partition, the corresponding equivalence relation is the union of $A \times A$ over all blocks $A$. Two elements are related exactly when they lie in the same block.

## Solution

a) $\{0\} \times \{0\}$ together with $\{1, 2\} \times \{1, 2\}$ and $\{3, 4, 5\} \times \{3, 4, 5\}$ gives
$$
\begin{gathered}
(0,0),\\
(1,1), (1,2), (2,1), (2,2),\\
(3,3), (3,4), (3,5), (4,3), (4,4), (4,5), (5,3), (5,4), (5,5).
\end{gathered}
$$

b)
$$
\begin{gathered}
(0,0), (0,1), (1,0), (1,1),\\
(2,2), (2,3), (3,2), (3,3),\\
(4,4), (4,5), (5,4), (5,5).
\end{gathered}
$$

c)
$$
\begin{gathered}
(0,0), (0,1), (0,2), (1,0), (1,1), (1,2), (2,0), (2,1), (2,2),\\
(3,3), (3,4), (3,5), (4,3), (4,4), (4,5), (5,3), (5,4), (5,5).
\end{gathered}
$$

d) The partition into singletons gives the identity relation
$$
(0,0), (1,1), (2,2), (3,3), (4,4), (5,5).
$$
