---
id: dm1-notes-rosen-discrete-math-8e-c0661-q64
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 64
question_label: Exercise 64*
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
- closures
difficulty: 3
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q226
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q226
---

## Problem

Do we necessarily get an equivalence relation when we form the symmetric closure of the reflexive closure of the transitive closure of a relation?

## Hint

The transitive closure is transitive, and the reflexive closure keeps that, but the final symmetric closure can create new two-step paths whose shortcut is missing. Look for a small counterexample.

## Solution

No. Let $A = \{1, 2, 3\}$ and $R = \{(1, 2), (1, 3)\}$.

The transitive closure of $R$ is $R$ itself, since no chain of two related pairs exists. The reflexive closure adds $(i, i)$ for each $i \in A$. The symmetric closure then adds $(2, 1)$ and $(3, 1)$. The resulting relation contains $(2, 1)$ and $(1, 3)$ but not $(2, 3)$, so it is not transitive, and it is not an equivalence relation.

The symmetric closure of a transitive relation need not be transitive, so the answer is no in general.
