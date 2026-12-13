---
id: dm1-notes-rosen-discrete-math-8e-c0144-q011
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 11
question_label: '11'
points: null
language: en
topics:
- sets
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q011.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q013
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q013
---

## Problem

11. Determine whether each of these statements is true or false.

a) $0 \in \emptyset \quad$ b) $\emptyset \in \{0\} \quad$ c) $\{0\} \subset \emptyset \quad$ d) $\emptyset \subset \{0\} \quad$ e) $\{0\} \in \{0\} \quad$ f) $\{0\} \subset \{0\} \quad$ g) $\{\emptyset\} \subseteq \{\emptyset\}$

## Hint

Distinguish membership ($\in$) from inclusion ($\subseteq$, $\subset$). A set is a proper subset of another only when it is contained but not equal.

## Solution

a) False: $\emptyset$ has no elements, so $0 \notin \emptyset$.

b) False: the only element of $\{0\}$ is the number 0, and $\emptyset \ne 0$.

c) False: $\{0\}$ is not a subset of $\emptyset$ because $0 \notin \emptyset$.

d) True: $\emptyset$ is a subset of every set and $\emptyset \ne \{0\}$.

e) False: the only element of $\{0\}$ is 0, not $\{0\}$.

f) False: $\{0\} \subseteq \{0\}$ holds, but the two sets are equal, so $\subset$ (proper) fails.

g) True: every set is a subset of itself.
