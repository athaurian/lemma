---
id: dm1-notes-rosen-discrete-math-8e-c0661-q56
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 56
question_label: Exercise 56
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q218
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q218
---

## Problem

Suppose that $R_1$ and $R_2$ are equivalence relations on the set $S$. Determine whether each of these combinations of $R_1$ and $R_2$ must be an equivalence relation.

a) $R_1 \cup R_2$

b) $R_1 \cap R_2$

c) $R_1 \oplus R_2$

## Hint

The intersection keeps every property that both relations have. For the union and the symmetric difference, try small equivalence relations on a three-element set.

## Solution

a) Not necessarily. Let $S = \{1, 2, 3\}$, let $R_1$ have classes $\{1, 2\}, \{3\}$, and let $R_2$ have classes $\{1\}, \{2, 3\}$. The union contains $(1, 2)$ and $(2, 3)$ but not $(1, 3)$, so it is not transitive.

b) Yes, always. The relation is reflexive because $(a, a)$ belongs to both $R_1$ and $R_2$. It is symmetric because a pair in both relations has its reverse in both. It is transitive because a two-step chain in the intersection is a two-step chain in each of $R_1$ and $R_2$.

c) Not necessarily. For any $a \in S$, the pair $(a, a)$ belongs to both $R_1$ and $R_2$, so it is not in the symmetric difference. Hence $R_1 \oplus R_2$ is not reflexive (when $S$ is nonempty), so it is not an equivalence relation.
