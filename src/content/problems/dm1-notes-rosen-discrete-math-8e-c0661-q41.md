---
id: dm1-notes-rosen-discrete-math-8e-c0661-q41
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 41
question_label: Exercise 41
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q41.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q203
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q203
---

## Problem

Which of these collections of subsets are partitions of $\{1, 2, 3, 4, 5, 6\}$?

a) $\{1, 2\}, \{2, 3, 4\}, \{4, 5, 6\}$

b) $\{1\}, \{2, 3, 6\}, \{4\}, \{5\}$

c) $\{2, 4, 6\}, \{1, 3, 5\}$

d) $\{1, 4, 5\}, \{2, 6\}$

## Hint

A partition needs nonempty blocks that are pairwise disjoint and whose union is the whole set. Look for a repeated element or a missing element.

## Solution

a) No. The blocks overlap, since 2 belongs to $\{1, 2\}$ and to $\{2, 3, 4\}$, and 4 belongs to $\{2, 3, 4\}$ and to $\{4, 5, 6\}$.

b) Yes. The four blocks are nonempty, disjoint, and their union is $\{1, 2, 3, 4, 5, 6\}$.

c) Yes. The two blocks are disjoint and cover all six elements.

d) No. The element 3 belongs to no block, so the union is not the whole set.
