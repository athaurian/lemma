---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q177
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 177
question_label: Exercise 15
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
- dm1-notes-rosen-discrete-math-8e-c0661-q15
---
## Problem

Let $R$ be the relation on the set of ordered pairs of positive integers such that $((a, b), (c, d)) \in R$ if and only if $a + d = b + c$. Show that $R$ is an equivalence relation.

## Hint

$a + d = b + c$ is the same as $a - b = c - d$: compare the difference.

## Solution

Observe that $a + d = b + c \iff a - b = c - d$.

Reflexive: $a - b = a - b$, so $((a,b),(a,b)) \in R$.

Symmetric: if $a - b = c - d$, then $c - d = a - b$.

Transitive: if $a - b = c - d$ and $c - d = e - f$, then $a - b = e - f$.

Hence $R$ is an equivalence relation. The class of $(a, b)$ is $\{(c, d) : c - d = a - b\}$, the set of ordered pairs with the same difference.
