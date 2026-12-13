---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q065"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 14
question_label: "14"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q065.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Find the sets $A$ and $B$ if $A - B = \{1, 5, 7, 8\}$, $B - A = \{2, 10\}$, and $A \cap B = \{3, 6, 9\}$.

## Hint

The three given sets partition the elements of $A \cup B$: everything in $A$ is in $A - B$ or in $A \cap B$, and similarly for $B$.

## Solution

An element of $A$ is either in $A - B$ or in $A \cap B$, so
$A = (A - B) \cup (A \cap B) = \{1, 5, 7, 8\} \cup \{3, 6, 9\} = \boxed{\{1, 3, 5, 6, 7, 8, 9\}}$.
Similarly
$B = (B - A) \cup (A \cap B) = \{2, 10\} \cup \{3, 6, 9\} = \boxed{\{2, 3, 6, 9, 10\}}$.
