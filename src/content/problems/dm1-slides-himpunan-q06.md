---
id: dm1-slides-himpunan-q06
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 1 - himpunan
paper_slug: dm1-slides-himpunan
question_number: 6
question_label: Slide 20
points: null
language: id
topics:
- sets
difficulty: 1
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-slides-himpunan-q06.py
source_files:
- md_01/slides/himpunan.pdf (p. 20)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide example on set difference; the right-hand sides are blank in the source.
- The slide also carries a generic Venn diagram illustration with labels U, A, B and no problem data, so it is not reproduced.
duplicate_of: dm1-slides-himpunan-q08
also_appeared_in:
- dm1-slides-himpunan-q08
- dm1-slides-himpunan-q02
---

## Problem

$$\{1, 3, 5\} - \{1, 2, 3\} =$$

$$\{1, 2, 3\} - \{1, 3, 5\} =$$

## Hint

$A - B$ keeps the elements of $A$ and drops every element that also lies in $B$. Order matters here, because the two expressions have different left operands.

## Solution

$$A - B = \{x \mid x \in A \text{ dan } x \notin B\}.$$

**First expression.** The shared elements of $\{1, 3, 5\}$ and $\{1, 2, 3\}$ are $1$ and $3$. Removing them from the first set yields
$$\{1, 3, 5\} - \{1, 2, 3\} = \boxed{\{5\}}.$$

**Second expression.** The shared elements of $\{1, 2, 3\}$ and $\{1, 3, 5\}$ are again $1$ and $3$. Removing them from the first set yields
$$\{1, 2, 3\} - \{1, 3, 5\} = \boxed{\{2\}}.$$

The two answers differ, which shows that set difference is not commutative.
