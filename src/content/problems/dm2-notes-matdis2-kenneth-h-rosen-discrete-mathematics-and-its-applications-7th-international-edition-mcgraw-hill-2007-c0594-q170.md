---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q170
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 170
question_label: Exercise 8
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q08
---
## Problem

Let $R$ be the relation on the set of all sets of real numbers such that $S\,R\,T$ if and only if $S$ and $T$ have the same cardinality. Show that $R$ is an equivalence relation. What are the equivalence classes of the sets $\{0, 1, 2\}$ and $\mathbb{Z}$?

## Hint

Same cardinality means there is a bijection between the sets. Use the identity map, inverse maps, and compositions of bijections.

## Solution

Reflexive: the identity map is a bijection $S \to S$.

Symmetric: if $f : S \to T$ is a bijection, then $f^{-1} : T \to S$ is a bijection.

Transitive: if $f : S \to T$ and $g : T \to U$ are bijections, then $g \circ f : S \to U$ is a bijection.

The class of $\{0, 1, 2\}$ is the collection of all sets with exactly three elements, since two finite sets are in bijection exactly when they have the same number of elements.

The class of $\mathbb{Z}$ is the collection of all countably infinite sets (for example $\mathbb{N}$, $\mathbb{Q}$, the even integers, and $\mathbb{Z} \times \mathbb{Z}$), since these are exactly the sets in bijection with $\mathbb{Z}$. By Cantor's theorem, $\mathbb{R}$ is not in this class.
