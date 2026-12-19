---
id: dm1-notes-rosen-discrete-math-8e-c0661-q11
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 11
question_label: Exercise 11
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q173
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q173
---

## Problem

Show that the relation $R$ consisting of all pairs $(x, y)$ such that $x$ and $y$ are bit strings of length three or more that agree in their first three bits is an equivalence relation on the set of all bit strings of length three or more.

## Hint

The relation compares only the first three bits. Each of the three properties follows from the corresponding property of equality of 3-bit prefixes.

## Solution

Let $S$ be the set of bit strings of length three or more, and let $p(x)$ be the first three bits of $x \in S$. Then $x\,R\,y$ exactly when $p(x) = p(y)$.

- **Reflexive:** $p(x) = p(x)$, so $x\,R\,x$.
- **Symmetric:** if $p(x) = p(y)$, then $p(y) = p(x)$.
- **Transitive:** if $p(x) = p(y)$ and $p(y) = p(z)$, then $p(x) = p(z)$.

Therefore $R$ is an equivalence relation on $S$.
