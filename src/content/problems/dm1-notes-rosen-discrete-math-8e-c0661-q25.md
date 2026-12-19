---
id: dm1-notes-rosen-discrete-math-8e-c0661-q25
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 25
question_label: Exercise 25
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q187
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q187
---

## Problem

Show that the relation $R$ on the set of all bit strings such that $s\,R\,t$ if and only if $s$ and $t$ contain the same number of 1s is an equivalence relation.

## Hint

Associate with each bit string the number of 1s it contains. The relation says these numbers are equal.

## Solution

Let $N(s)$ be the number of 1s in the bit string $s$. Then $s\,R\,t$ exactly when $N(s) = N(t)$.

- **Reflexive:** $N(s) = N(s)$, so $s\,R\,s$.
- **Symmetric:** if $N(s) = N(t)$, then $N(t) = N(s)$.
- **Transitive:** if $N(s) = N(t)$ and $N(t) = N(u)$, then $N(s) = N(u)$.

Therefore $R$ is an equivalence relation. Its classes are the sets of bit strings with a fixed number of 1s, one class for each $k \ge 0$.
