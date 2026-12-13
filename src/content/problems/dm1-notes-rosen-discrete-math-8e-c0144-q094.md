---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q094"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

43. Show that if $A$ is a subset of a universal set $U$, then

a) $A \oplus A = \emptyset$. $\quad$ b) $A \oplus \emptyset = A$. $\quad$ c) $A \oplus U = \overline{A}$. $\quad$ d) $A \oplus \overline{A} = U$.

## Hint

Use $A \oplus B = (A \cup B) - (A \cap B)$ from Exercise 41 and the identities of Table 1.

## Solution

Using $A \oplus B = (A \cup B) - (A \cap B)$:

a) $A \oplus A = (A \cup A) - (A \cap A) = A - A = \boxed{\emptyset}$.

b) $A \oplus \emptyset = (A \cup \emptyset) - (A \cap \emptyset) = A - \emptyset = \boxed{A}$.

c) $A \oplus U = (A \cup U) - (A \cap U) = U - A = \boxed{\overline{A}}$.

d) $A \oplus \overline{A} = (A \cup \overline{A}) - (A \cap \overline{A}) = U - \emptyset = \boxed{U}$.
