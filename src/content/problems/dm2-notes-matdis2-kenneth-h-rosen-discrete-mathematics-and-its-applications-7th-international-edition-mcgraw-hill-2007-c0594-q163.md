---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q163
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 163
question_label: Exercise 1
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q01
---
## Problem

Which of these relations on $\{0, 1, 2, 3\}$ are equivalence relations? Determine the properties of an equivalence relation that the others lack.

a) $\{(0, 0), (1, 1), (2, 2), (3, 3)\}$

b) $\{(0, 0), (0, 2), (2, 0), (2, 2), (2, 3), (3, 2), (3, 3)\}$

c) $\{(0, 0), (1, 1), (1, 2), (2, 1), (2, 2), (3, 3)\}$

d) $\{(0, 0), (1, 1), (1, 3), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3)\}$

e) $\{(0, 0), (0, 1), (0, 2), (1, 0), (1, 1), (1, 2), (2, 0), (2, 2), (3, 3)\}$

## Hint

An equivalence relation is reflexive (every $x$ satisfies $x\,R\,x$), symmetric (whenever $x\,R\,y$, also $y\,R\,x$), and transitive (whenever $x\,R\,y$ and $y\,R\,z$, also $x\,R\,z$).

## Solution

a) Equivalence relation. It contains every pair $(x, x)$ and is symmetric. It is transitive because every composition of pairs returns a diagonal pair $(x, x)$, which is present.

b) Not an equivalence relation. It is symmetric, but not reflexive: $(1, 1)$ is missing. It is also not transitive: $(0, 2)$ and $(2, 3)$ belong to $R$, but $(0, 3)$ does not.

c) Equivalence relation. All diagonal pairs are present and the relation is symmetric. The only nontrivial link is between $1$ and $2$, and $(1, 2)$ composed with $(2, 1)$ gives $(1, 1)$ and $(2, 2)$, both present. Its equivalence classes are $\{0\}$, $\{1, 2\}$, and $\{3\}$.

d) Not an equivalence relation. It is reflexive and symmetric, but $(1, 3)$ and $(3, 2)$ belong to $R$ while $(1, 2)$ does not, so it is not transitive.

e) Not an equivalence relation. It is reflexive, but $(1, 2) \in R$ while $(2, 1) \notin R$, so it is not symmetric. It is also not transitive: $(2, 0)$ and $(0, 1)$ belong to $R$, but $(2, 1)$ does not.
