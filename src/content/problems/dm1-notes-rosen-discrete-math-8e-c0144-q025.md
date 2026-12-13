---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q025"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q025.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. How many elements does each of these sets have where $a$ and $b$ are distinct elements?

a) $\mathcal{P}(\{a, b, \{a, b\}\})$

b) $\mathcal{P}(\{\emptyset, a, \{a\}, \{\{a\}\}\})$

c) $\mathcal{P}(\mathcal{P}(\emptyset))$

## Hint

A set with $n$ elements has a power set with $2^n$ elements. Count the elements of the inner set first.

## Solution

Use $|\mathcal{P}(X)| = 2^{|X|}$.

a) $|\{a, b, \{a, b\}\}| = 3$, so the power set has $2^3 = \boxed{8}$ elements.

b) $|\{\emptyset, a, \{a\}, \{\{a\}\}\}| = 4$, so the power set has $2^4 = \boxed{16}$ elements.

c) $\mathcal{P}(\emptyset) = \{\emptyset\}$ has 1 element, so $\mathcal{P}(\mathcal{P}(\emptyset))$ has $2^1 = \boxed{2}$ elements.
