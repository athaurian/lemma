---
id: dm1-notes-rosen-discrete-math-8e-c0661-q62
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 62
question_label: Exercise 62
points: null
language: en
topics:
- functions-and-sequences
- counting-rules
proposed_topics:
- equivalence-relations
- bell-numbers
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q62.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q224
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q224
---

## Problem

Determine the number of different equivalence relations on a set with four elements by listing them.

## Hint

Equivalence relations on a set correspond to partitions. Organize the partitions of a four-element set by the number of blocks.

## Solution

Let the set be $\{1, 2, 3, 4\}$. The partitions, grouped by number of blocks, are:

One block:
1. $\{1, 2, 3, 4\}$

Two blocks:
2. $\{1, 2, 3\}, \{4\}$
3. $\{1, 2, 4\}, \{3\}$
4. $\{1, 3, 4\}, \{2\}$
5. $\{2, 3, 4\}, \{1\}$
6. $\{1, 2\}, \{3, 4\}$
7. $\{1, 3\}, \{2, 4\}$
8. $\{1, 4\}, \{2, 3\}$

Three blocks:
9. $\{1, 2\}, \{3\}, \{4\}$
10. $\{1, 3\}, \{2\}, \{4\}$
11. $\{1, 4\}, \{2\}, \{3\}$
12. $\{2, 3\}, \{1\}, \{4\}$
13. $\{2, 4\}, \{1\}, \{3\}$
14. $\{3, 4\}, \{1\}, \{2\}$

Four blocks:
15. $\{1\}, \{2\}, \{3\}, \{4\}$

There are 15 partitions, so there are $\boxed{15}$ different equivalence relations on a set with four elements.
