---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q012"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 12
question_label: "12"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q012.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

12. Determine whether these statements are true or false.

a) $\emptyset \in \{\emptyset\} \quad$ b) $\emptyset \in \{\emptyset, \{\emptyset\}\} \quad$ c) $\{\emptyset\} \in \{\emptyset\} \quad$ d) $\{\emptyset\} \in \{\{\emptyset\}\} \quad$ e) $\{\emptyset\} \subset \{\emptyset, \{\emptyset\}\} \quad$ f) $\{\{\emptyset\}\} \subset \{\emptyset, \{\emptyset\}\} \quad$ g) $\{\{\emptyset\}\} \subset \{\{\emptyset\}, \emptyset\}$

## Hint

Treat $\emptyset$ as a single object and $\{\emptyset\}$ as another. For each $\in$ question check whether the left object appears literally in the list on the right, and for $\subset$ check inclusion plus inequality.

## Solution

a) True: $\emptyset$ is the sole element of $\{\emptyset\}$.

b) True: $\emptyset$ is one of the two elements.

c) False: the only element of $\{\emptyset\}$ is $\emptyset$, and $\{\emptyset\} \ne \emptyset$.

d) True: the only element of $\{\{\emptyset\}\}$ is $\{\emptyset\}$.

e) True: $\{\emptyset\}$ is an element of $\{\emptyset, \{\emptyset\}\}$, so it is a subset, and the sets differ.

f) True: every element of $\{\{\emptyset\}\}$ (namely $\{\emptyset\}$) belongs to $\{\emptyset, \{\emptyset\}\}$, and the sets differ.

g) True: the same containment as (f), with the elements of the right-hand set written in a different order.
