---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q120"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 69
question_label: "69"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q120.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0144-q119
has_diagram: false
has_illegible: false
---

## Problem

69. Answer the same questions as posed in Exercise 68 where all sets are multisets, and not ordinary sets.

## Hint

In a multiset repetitions count. Use the multiset operations: union = maximum multiplicity, intersection = minimum, difference = multiplicity difference. Compare e.g. $\{a,a\} \cup \{a,a,a\}$, which keeps 3 copies of $a$.

## Solution

As multisets, $\{a, a\}$ has multiplicity 2 of $a$ and $\{a, a, a\}$ has multiplicity 3. Union = max, intersection = min, difference = difference.

a) False: $\{a,a\} \cup \{a,a,a\} = \{a,a,a\}$ (max of 2 and 3), while the right side has 5 copies.

b) False: $\{a,a\} \cup \{a,a,a\} = \{a,a,a\} \ne \{a\}$.

c) True: $\{a,a\} \cap \{a,a,a\} = \{a,a\}$ (min of 2 and 3 is 2).

d) False: the intersection is $\{a,a\}$, not $\{a\}$.

e) True: $\{a,a,a\} - \{a,a\} = \{a\}$ (3 − 2 = 1 copy).
