---
id: dm1-notes-rosen-discrete-math-8e-c0661-q12
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 12
question_label: Exercise 12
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q174
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q174
---

## Problem

Show that the relation $R$ consisting of all pairs $(x, y)$ such that $x$ and $y$ are bit strings of length three or more that agree except perhaps in their first three bits is an equivalence relation on the set of all bit strings of length three or more.

## Hint

"Agree except perhaps in their first three bits" means the bits from position four onward are identical. Compare the tails of the strings.

## Solution

Let $S$ be the set of bit strings of length three or more, and let $t(x)$ be the string obtained from $x$ by deleting its first three bits. Then $x\,R\,y$ exactly when $t(x) = t(y)$.

- **Reflexive:** $t(x) = t(x)$, so $x\,R\,x$.
- **Symmetric:** if $t(x) = t(y)$, then $t(y) = t(x)$.
- **Transitive:** if $t(x) = t(y)$ and $t(y) = t(z)$, then $t(x) = t(z)$.

Therefore $R$ is an equivalence relation on $S$. Its classes are the sets of strings sharing a common tail after the first three bits.
