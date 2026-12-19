---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q221
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 221
question_label: Exercise 59
points: null
language: en
topics:
- relations
- advanced-counting
difficulty: 3
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q59
---
## Problem

Let $R$ be the relation on the set of all colorings of the $2 \times 2$ checkerboard where each of the four squares is colored either red or blue so that $(C_1, C_2)$, where $C_1$ and $C_2$ are $2 \times 2$ checkerboards with each of their four squares colored blue or red, belongs to $R$ if and only if $C_2$ can be obtained from $C_1$ either by rotating the checkerboard or by rotating it and then reflecting it.

a) Show that $R$ is an equivalence relation.

b) What are the equivalence classes of $R$?

## Hint

The allowed moves are the 8 symmetries of the square. For the count use Burnside's lemma, averaging the number of colorings fixed by each symmetry.

## Solution

a) The moves are the elements of the symmetry group of the square: the identity, rotations, and reflections. The identity fixes every coloring, each move has an inverse move, and a composition of two moves is again a move. Hence $R$ is reflexive, symmetric, and transitive.

b) By Burnside's lemma, the number of classes is
$$\frac{1}{8}\left(2^4 + 2\cdot 2^1 + 2^2 + 2\cdot 2^2 + 2\cdot 2^3\right) = \frac{16 + 4 + 4 + 8 + 16}{8} = \frac{48}{8} = 6,$$
counting the identity ($16$ fixed colorings), the two $90^\circ$ rotations ($2$ each), the $180^\circ$ rotation ($4$), the two reflections in horizontal or vertical axes ($4$ each), and the two diagonal reflections ($8$ each).

The six classes are: all red, all blue, three red and one blue, one red and three blue, two red adjacent, and two red diagonal.
