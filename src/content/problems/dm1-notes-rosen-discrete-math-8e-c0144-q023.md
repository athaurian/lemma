---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q023"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q023.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Find the power set of each of these sets, where $a$ and $b$ are distinct elements.

a) $\{a\} \quad$ b) $\{a, b\} \quad$ c) $\{\emptyset, \{\emptyset\}\}$

## Hint

The power set is the set of all subsets, including $\emptyset$ and the set itself. A set with $n$ elements has $2^n$ subsets, so list them systematically by size.

## Solution

a) $\mathcal{P}(\{a\}) = \boxed{\{\emptyset, \{a\}\}}$.

b) $\mathcal{P}(\{a, b\}) = \boxed{\{\emptyset, \{a\}, \{b\}, \{a, b\}\}}$.

c) Writing $E = \emptyset$, the set is $\{E, \{E\}\}$ with elements $E$ and $\{E\}$, so
$\mathcal{P}(\{E, \{E\}\}) = \{E, \{E\}, \{\{E\}\}, \{E, \{E\}\}\} = \boxed{\{\emptyset, \{\emptyset\}, \{\{\emptyset\}\}, \{\emptyset, \{\emptyset\}\}\}}$.
