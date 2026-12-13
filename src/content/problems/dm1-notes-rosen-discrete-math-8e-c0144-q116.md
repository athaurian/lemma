---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q116"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 65
question_label: "65"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q116.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

65. The successor of the set $A$ is the set $A \cup \{A\}$. Find the successors of the following sets.

a) $\{1, 2, 3\} \quad$ b) $\emptyset \quad$ c) $\{\emptyset\} \quad$ d) $\{\emptyset, \{\emptyset\}\}$

## Hint

Form the set whose elements are those of $A$ together with the set $A$ itself as one new element.

## Solution

a) $\{1, 2, 3\}$: successor $\{1, 2, 3\} \cup \{\{1, 2, 3\}\} = \boxed{\{1, 2, 3, \{1, 2, 3\}\}}$.

b) $\emptyset$: successor $\emptyset \cup \{\emptyset\} = \boxed{\{\emptyset\}}$.

c) $\{\emptyset\}$: successor $\{\emptyset\} \cup \{\{\emptyset\}\} = \boxed{\{\emptyset, \{\emptyset\}\}}$.

d) $\{\emptyset, \{\emptyset\}\}$: successor $\{\emptyset, \{\emptyset\}\} \cup \{\{\emptyset, \{\emptyset\}\}\} = \boxed{\{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}}$.
