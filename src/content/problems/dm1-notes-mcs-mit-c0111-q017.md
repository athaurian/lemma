---
id: "dm1-notes-mcs-mit-c0111-q017"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 17
question_label: "4.17"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 132)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Describe a total injective function $[= 1 \text{ out}], [\le 1 \text{ in}]$ from $\mathbb{R} \to \mathbb{R}$ that is not a bijection.

## Hint

It must be defined on every real, and two different inputs must give two different outputs, but some real must be missed. Exponential or arctangent both work.

## Solution

Take $f(x) = e^x$, with domain and codomain $\mathbb{R}$.

- Total and a function: $e^x$ is defined for every real $x$, and each $x$ has exactly one value, so $[= 1 \text{ out}]$ holds.
- Injective: if $e^{x_1} = e^{x_2}$, applying the logarithm gives $x_1 = x_2$, so $[ \le 1 \text{ in}]$ holds.
- Not a bijection: $e^x > 0$ for every real $x$, so no negative number (for instance $-1$) is in the range. Hence $f$ is not surjective.

So $f$ is a total injective function that is not a bijection.

## Rubric Notes

(No rubric exists for this unit.)
