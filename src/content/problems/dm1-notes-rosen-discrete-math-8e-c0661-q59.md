---
id: dm1-notes-rosen-discrete-math-8e-c0661-q59
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 59
question_label: Exercise 59*
points: null
language: en
topics:
- functions-and-sequences
- counting-rules
proposed_topics:
- equivalence-relations
- group-actions
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q59.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q221
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q221
---

## Problem

Let $R$ be the relation on the set of all colorings of the $2 \times 2$ checkerboard where each of the four squares is colored either red or blue so that $(C_1, C_2)$, where $C_1$ and $C_2$ are $2 \times 2$ checkerboards with each of their four squares colored blue or red, belongs to $R$ if and only if $C_2$ can be obtained from $C_1$ either by rotating the checkerboard or by rotating it and then reflecting it.

a) Show that $R$ is an equivalence relation.

b) What are the equivalence classes of $R$?

## Hint

The allowed moves are the eight symmetries of the square (four rotations and four reflections), and they form a group. Two colorings are related when a symmetry maps one to the other.

## Solution

a) The eight symmetries of the square form a group, and $R$ holds for $(C_1, C_2)$ exactly when some symmetry sends $C_1$ to $C_2$.

- **Reflexive:** the identity sends $C$ to $C$.
- **Symmetric:** if a symmetry sends $C_1$ to $C_2$, its inverse sends $C_2$ back to $C_1$.
- **Transitive:** the composition of a symmetry carrying $C_1$ to $C_2$ with one carrying $C_2$ to $C_3$ carries $C_1$ to $C_3$.

b) Two colorings are equivalent when one can be moved onto the other by a symmetry, so a class is determined by the pattern of colors, not by their positions. The classes are:
- all four squares red (1 coloring)
- all four squares blue (1 coloring)
- exactly one red square (4 colorings)
- exactly three red squares, that is, exactly one blue square (4 colorings)
- two red squares adjacent (4 colorings)
- two red squares diagonally opposite (2 colorings)

So there are six equivalence classes, containing $1 + 1 + 4 + 4 + 4 + 2 = 16$ colorings in total.
