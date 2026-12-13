---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q124"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 73
question_label: "73"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q124.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

73. The complement of a fuzzy set $S$ is the set $\overline{S}$, with the degree of the membership of an element in $\overline{S}$ equal to 1 minus the degree of membership of this element in $S$. Find $\overline{F}$ (the fuzzy set of people who are not famous) and $\overline{R}$ (the fuzzy set of people who are not rich).

Context: $F = \{0.6\ \text{Alice}, 0.9\ \text{Brian}, 0.4\ \text{Fred}, 0.1\ \text{Oscar}, 0.5\ \text{Rita}\}$ is the fuzzy set of famous people and $R = \{0.4\ \text{Alice}, 0.8\ \text{Brian}, 0.2\ \text{Fred}, 0.9\ \text{Oscar}, 0.7\ \text{Rita}\}$ the fuzzy set of rich people.

## Hint

Replace each degree of membership by $1$ minus that degree; elements with degree 0 are omitted.

## Solution

$\overline{F} = \boxed{\{0.4\ \text{Alice}, 0.1\ \text{Brian}, 0.6\ \text{Fred}, 0.9\ \text{Oscar}, 0.5\ \text{Rita}\}}$.

$\overline{R} = \boxed{\{0.6\ \text{Alice}, 0.2\ \text{Brian}, 0.8\ \text{Fred}, 0.1\ \text{Oscar}, 0.3\ \text{Rita}\}}$.
