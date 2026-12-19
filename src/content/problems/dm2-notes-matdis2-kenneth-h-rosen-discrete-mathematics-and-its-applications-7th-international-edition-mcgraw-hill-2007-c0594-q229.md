---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q229
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 229
question_label: Exercise 67
points: null
language: en
topics:
- relations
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
- dm1-notes-rosen-discrete-math-8e-c0661-q67
---
## Problem

Devise an algorithm to find the smallest equivalence relation containing a given relation.

## Hint

Join the endpoints of each given pair and take connected components, for instance with a union-find structure.

## Solution

Algorithm (union-find):

Input: a finite set $A$ and a relation $R \subseteq A \times A$.

1. For each $a \in A$, call $\operatorname{make-set}(a)$.
2. For each $(a, b) \in R$, call $\operatorname{union}(a, b)$.
3. For every pair $(x, y) \in A \times A$, put $(x, y)$ in $E$ if and only if $\operatorname{find}(x) = \operatorname{find}(y)$.
4. Return $E$.

Correctness: after step 2, $\operatorname{find}(x) = \operatorname{find}(y)$ exactly when $x$ and $y$ are joined by a chain of pairs from $R$ (read in either direction). Every equivalence relation containing $R$ must relate the endpoints of such a chain, by repeated use of symmetry and transitivity. The relation $E$ is "lie in the same component", which is reflexive, symmetric, and transitive, contains $R$, and is contained in every equivalence relation containing $R$. Hence $E$ is the smallest one.

Steps 1 and 2 take $O(|A| + |R| \alpha(|A|))$ with union-find, and step 3 takes $O(|A|^2)$.
