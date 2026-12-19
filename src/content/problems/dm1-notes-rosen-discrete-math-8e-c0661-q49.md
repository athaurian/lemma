---
id: dm1-notes-rosen-discrete-math-8e-c0661-q49
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 49
question_label: Exercise 49
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
- congruence
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q211
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q211
---

## Problem

Show that the partition formed from congruence classes modulo 6 is a refinement of the partition formed from congruence classes modulo 3.

## Hint

A partition $P_1$ refines $P_2$ when every block of $P_1$ is a subset of a block of $P_2$. Use that 6 is a multiple of 3.

## Solution

The blocks are $[r]_6 = \{6k + r \mid k \in \mathbb{Z}\}$ and $[s]_3 = \{3k + s \mid k \in \mathbb{Z}\}$.

Take $x \in [r]_6$, so $x = 6k + r$ for some integer $k$. Then $x = 3(2k) + r$, which shows $x \in [r]_3$, where $r$ is read modulo 3 if necessary. Hence
$$[r]_6 \subseteq [r]_3 \quad \text{for every } r.$$
Every block of the modulo 6 partition is contained in a block of the modulo 3 partition, so the first partition is a refinement of the second.
