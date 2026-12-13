---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q009"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 9
question_label: "9"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q009.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

9. For each of the following sets, determine whether 2 is an element of that set.

a) $\{x \in \mathbb{R} \mid x \text{ is an integer greater than } 1\}$

b) $\{x \in \mathbb{R} \mid x \text{ is the square of an integer}\}$

c) $\{2, \{2\}\} \quad$ d) $\{\{2\}, \{\{2\}\}\} \quad$ e) $\{\{2\}, \{2, \{2\}\}\} \quad$ f) $\{\{\{2\}\}\}$

## Hint

Inspect the elements one level at a time. In (c)-(f) the set contains other sets, so ask whether the number 2 itself (not the set $\{2\}$) is among the listed elements.

## Solution

a) Yes: 2 is an integer greater than 1.

b) No: 2 is not the square of an integer ($1^2 = 1 < 2 < 4 = 2^2$).

c) Yes: the listed elements are 2 and $\{2\}$.

d) No: the elements are $\{2\}$ and $\{\{2\}\}$; the number 2 is not among them.

e) No: the elements are $\{2\}$ and $\{2, \{2\}\}$; 2 itself is not among them (it is only inside those sets).

f) No: the only element is $\{\{2\}\}$.
