---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q086"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

35. Let $A$, $B$, and $C$ be sets. Use the identities in Table 1 to show that $\overline{(A \cup B)} \cap \overline{(B \cup C)} \cap \overline{(A \cup C)} = \overline{A} \cap \overline{B} \cap \overline{C}$.

## Hint

Apply De Morgan's law to each overlined union, then collect the resulting intersections.

## Solution

By De Morgan's law, $\overline{(A \cup B)} = \overline{A} \cap \overline{B}$, and similarly for the other two factors. Hence
$\overline{(A \cup B)} \cap \overline{(B \cup C)} \cap \overline{(A \cup C)} = (\overline{A} \cap \overline{B}) \cap (\overline{B} \cap \overline{C}) \cap (\overline{A} \cap \overline{C})$.
Using idempotence ($\overline{A} \cap \overline{A} = \overline{A}$, etc.) and reassociating:
$= \overline{A} \cap \overline{B} \cap \overline{C}$.
