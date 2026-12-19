---
id: dm1-notes-rosen-discrete-math-8e-c0661-q50
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 50
question_label: Exercise 50
points: null
language: en
topics:
- sets
proposed_topics:
- partitions
difficulty: 1
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q212
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q212
---

## Problem

Show that the partition of the set of people living in the United States consisting of subsets of people living in the same county (or parish) and same state is a refinement of the partition consisting of subsets of people living in the same state.

## Hint

A block of the finer partition is "same county and same state". A block of the coarser one is "same state". Compare them.

## Solution

A block of the first partition is the set of people who live in one fixed county of one fixed state. Every such person lives in that state, so the block is contained in the block of the second partition consisting of all people living in that state.

Every block of the first partition is a subset of a block of the second, so the first partition refines the second.
