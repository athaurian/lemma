---
id: dm1-notes-rosen-discrete-math-8e-c0661-q63
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 63
question_label: Exercise 63*
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
- closures
difficulty: 3
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q225
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q225
---

## Problem

Do we necessarily get an equivalence relation when we form the transitive closure of the symmetric closure of the reflexive closure of a relation?

## Hint

The symmetric closure of the reflexive closure is already reflexive and symmetric. A transitive closure preserves both of those properties, and it is transitive by construction.

## Solution

Yes. Let $R$ be a relation on a set $A$ and let $S = s(r(R))$, the symmetric closure of the reflexive closure of $R$.

- $S$ is reflexive, because $r(R)$ already contains $(a, a)$ for every $a \in A$.
- $S$ is symmetric, because the symmetric closure adds $(b, a)$ for every $(a, b)$.

Now let $T = t(S)$ be the transitive closure of $S$.

- $T$ is transitive by definition of transitive closure.
- $T$ is reflexive, because $S \subseteq T$ and $S$ is reflexive.
- $T$ is symmetric. If $(a, b) \in T$, then there is a path $a = x_0, x_1, \ldots, x_n = b$ with each $(x_i, x_{i+1}) \in S$. Since $S$ is symmetric, $(x_{i+1}, x_i) \in S$ for every $i$, so reversing the path gives a path from $b$ to $a$, that is, $(b, a) \in T$.

So $T$ is reflexive, symmetric, and transitive, which means it is an equivalence relation. In fact $T$ is the smallest equivalence relation containing $R$.
