---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q026"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q026.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

26. Determine whether each of these sets is the power set of a set, where $a$ and $b$ are distinct elements.

a) $\emptyset \quad$ b) $\{\emptyset, \{a\}\} \quad$ c) $\{\emptyset, \{a\}, \{\emptyset, a\}\} \quad$ d) $\{\emptyset, \{a\}, \{b\}, \{a, b\}\}$

## Hint

If $\mathcal{P}(X) = S$, then $X$ must be the union of the elements of $S$, so test whether $S = \mathcal{P}(\bigcup S)$. Also remember that a power set always contains $\emptyset$ and has $2^n$ elements.

## Solution

a) No: every power set contains $\emptyset$, but $\emptyset$ has no elements.

b) Yes: $\{\emptyset, \{a\}\} = \mathcal{P}(\{a\})$.

c) No: it has 3 elements, and a power set has $2^n$ elements; indeed $\bigcup S = \{a, \emptyset\}$ has 4 subsets, not 3.

d) Yes: $\{\emptyset, \{a\}, \{b\}, \{a, b\}\} = \mathcal{P}(\{a, b\})$.
