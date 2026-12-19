---
id: dm1-notes-rosen-discrete-math-8e-c0661-q51
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 51
question_label: Exercise 51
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q213
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q213
---

## Problem

Show that the partition of the set of bit strings of length 16 formed by equivalence classes of bit strings that agree on the last eight bits is a refinement of the partition formed from the equivalence classes of bit strings that agree on the last four bits.

## Hint

Agreeing on eight bits is a stronger condition than agreeing on four bits. Show that if two strings agree on the last eight bits, then they agree on the last four.

## Solution

Let $s \sim_8 t$ mean that $s$ and $t$ agree on their last eight bits, and $s \sim_4 t$ mean that they agree on their last four bits.

If $s \sim_8 t$, then the last four bits of $s$ equal the last four bits of $t$, because those bits are part of the last eight. Hence $s \sim_4 t$.

So every equivalence class of $\sim_8$ is contained in an equivalence class of $\sim_4$, which means the partition by the last eight bits refines the partition by the last four bits.
