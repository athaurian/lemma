---
id: dm1-slides-himpunan-q02
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 1 - himpunan
paper_slug: dm1-slides-himpunan
question_number: 2
question_label: Slide 7
points: null
language: id
topics:
- sets
difficulty: 1
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-slides-himpunan-q02.py
source_files:
- md_01/slides/himpunan.pdf (p. 7)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide example on set equality; the slide asks 'A = B?' and 'B = C?'.
duplicate_of: dm1-slides-himpunan-q08
also_appeared_in:
- dm1-slides-himpunan-q08
- dm1-slides-himpunan-q06
---

## Problem

- $A = \{1, 3, 5\}$
- $B = \{3, 5, 1\}$
- $C = \{1, 3, 5, 7\}$

$A = B$ ? $B = C$ ?

## Hint

Two sets are equal exactly when they contain the same elements. The order of the listing plays no role, but every element must match.

## Solution

The elements of a set decide its identity, not the order in which they are written. Both $A$ and $B$ contain exactly $1$, $3$ and $5$, so $\boxed{A = B}$.

For $B$ and $C$, the element $7$ lies in $C$ but not in $B$, so $\boxed{B \neq C}$. Equivalently $B \subseteq C$ but $C \nsubseteq B$.
