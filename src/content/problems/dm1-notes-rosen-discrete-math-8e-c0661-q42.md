---
id: dm1-notes-rosen-discrete-math-8e-c0661-q42
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 42
question_label: Exercise 42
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
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q42.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q204
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q204
---

## Problem

Which of these collections of subsets are partitions of $\{-3, -2, -1, 0, 1, 2, 3\}$?

a) $\{-3, -1, 1, 3\}, \{-2, 0, 2\}$

b) $\{-3, -2, -1, 0\}, \{0, 1, 2, 3\}$

c) $\{-3, 3\}, \{-2, 2\}, \{-1, 1\}, \{0\}$

d) $\{-3, -2, 2, 3\}, \{-1, 1\}$

## Hint

For each collection, check three things. Every block must be nonempty, no element may lie in two blocks, and every element of the set must occur in some block.

## Solution

a) Yes. The two blocks are disjoint and cover all seven elements.

b) No. The element 0 belongs to both blocks, so the blocks are not disjoint.

c) Yes. The four blocks are pairwise disjoint and cover all seven elements.

d) No. The element 0 belongs to no block, so the union is not the whole set.
