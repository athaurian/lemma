---
id: dm1-notes-rosen-discrete-math-8e-c0661-q13
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 13
question_label: Exercise 13
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q175
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q175
---

## Problem

Show that the relation $R$ consisting of all pairs $(x, y)$ such that $x$ and $y$ are bit strings that agree in their first and third bits is an equivalence relation on the set of all bit strings of length three or more.

## Hint

The condition is a conjunction of two equalities, one on bit 1 and one on bit 3. Check each property componentwise.

## Solution

Let $S$ be the set of bit strings of length three or more. For $x \in S$, write $x = x_1x_2x_3\ldots$, and define $q(x) = (x_1, x_3)$, the ordered pair of the first and third bits. Then $x\,R\,y$ exactly when $q(x) = q(y)$.

- **Reflexive:** $q(x) = q(x)$, so $x\,R\,x$.
- **Symmetric:** if $q(x) = q(y)$, then $q(y) = q(x)$.
- **Transitive:** if $q(x) = q(y)$ and $q(y) = q(z)$, then $q(x) = q(z)$.

Therefore $R$ is an equivalence relation on $S$.
