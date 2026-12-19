---
id: dm1-notes-rosen-discrete-math-8e-c0661-q67
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 67
question_label: Exercise 67
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
- algorithms
difficulty: 3
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q229
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q229
---

## Problem

Devise an algorithm to find the smallest equivalence relation containing a given relation.

## Hint

The pairs of the given relation force their endpoints into the same equivalence class. Merge classes until no pair crosses two classes, and use the connected components of the graph of the pairs.

## Solution

The input is a relation $R$ on a finite set $A$.

The algorithm uses union-find on the pairs.
1. Start with each element of $A$ in its own block, represented by a union-find structure.
2. For each pair $(a, b) \in R$, merge the blocks containing $a$ and $b$.
3. When all pairs have been processed, let $B_1, \ldots, B_k$ be the resulting blocks.
4. Output $\boxed{E = \bigcup_{i=1}^{k} B_i \times B_i}$.

The algorithm is correct. Any equivalence relation containing $R$ must put $a$ and $b$ in the same class for every $(a, b) \in R$, so it must contain each $B_i \times B_i$ and therefore $E$. The relation $E$ is itself an equivalence relation, because its classes are the blocks $B_i$, and it contains $R$ because each pair of $R$ lies inside one block. So $E$ is the smallest equivalence relation containing $R$.

The blocks are exactly the connected components of the graph on $A$ with edge set $R$. With union-find the running time is $O((|A| + |R|)\,\alpha(|A|))$, where $\alpha$ is the inverse Ackermann function.
