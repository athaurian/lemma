---
id: dm1-notes-rosen-discrete-math-8e-c0661-q08
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 8
question_label: Exercise 8
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- equivalence-relations
- cardinality
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 669 / book p. 646)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q170
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q170
---

## Problem

Let $R$ be the relation on the set of all sets of real numbers such that $S\,R\,T$ if and only if $S$ and $T$ have the same cardinality. Show that $R$ is an equivalence relation. What are the equivalence classes of the sets $\{0, 1, 2\}$ and $\mathbb{Z}$?

## Hint

Two sets have the same cardinality exactly when a bijection between them exists. Use the identity bijection, inverse bijections, and compositions of bijections.

## Solution

- **Reflexive:** the identity map on $S$ is a bijection from $S$ to $S$, so $S\,R\,S$.
- **Symmetric:** if $f$ is a bijection from $S$ to $T$, then $f^{-1}$ is a bijection from $T$ to $S$, so $S\,R\,T$ implies $T\,R\,S$.
- **Transitive:** if $f$ is a bijection from $S$ to $T$ and $g$ is a bijection from $T$ to $U$, then $g \circ f$ is a bijection from $S$ to $U$, so $S\,R\,T$ and $T\,R\,U$ imply $S\,R\,U$.

This proves that $R$ is an equivalence relation.

The class of $\{0, 1, 2\}$ is the collection of all sets of real numbers with exactly three elements, since a set is in bijection with a three-element set exactly when it has three elements.

The class of $\mathbb{Z}$ is the collection of all countably infinite sets of real numbers, since $\mathbb{Z}$ is countably infinite and two sets are in bijection exactly when they have the same cardinality.
