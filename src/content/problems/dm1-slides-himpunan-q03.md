---
id: "dm1-slides-himpunan-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - himpunan"
paper_slug: "dm1-slides-himpunan"
question_number: 3
question_label: "Slide 11"
points: null
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-himpunan-q03.py"
source_files:
  - "md_01/slides/himpunan.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide on cardinality; the two nested-empty-set entries are the fill-in items."
---

## Problem

$$|\{\{\emptyset\}\}| = \ldots \qquad |\{\emptyset, \{\emptyset\}, \{\{\emptyset\}\}\}| = \ldots$$

## Hint

Expand the inner braces one layer at a time. A set written as $\{x\}$ has exactly one element, whatever $x$ is, and a set never counts an element twice.

## Solution

The set $\{\{\emptyset\}\}$ has exactly one element, namely $\{\emptyset\}$, so

$$|\{\{\emptyset\}\}| = \boxed{1}.$$

For the second set, list its three elements: $\emptyset$, $\{\emptyset\}$ and $\{\{\emptyset\}\}$. They are pairwise distinct. The empty set has no elements, $\{\emptyset\}$ contains $\emptyset$, and $\{\{\emptyset\}\}$ contains $\{\emptyset\}$. Different membership patterns separate them, and no repetition collapses the list, so

$$|\{\emptyset, \{\emptyset\}, \{\{\emptyset\}\}\}| = \boxed{3}.$$
