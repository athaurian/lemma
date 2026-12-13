---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q040"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

40. Show that $A \times B \ne B \times A$, when $A$ and $B$ are nonempty, unless $A = B$.

## Hint

Assume $A \ne B$ and pick an element in one set but not the other; use an element of the other set to build a pair that distinguishes the two products.

## Solution

If $A = B$, then $A \times B = A \times A = B \times A$. Conversely, suppose $A \ne B$. Then (without loss of generality) there is $a \in A$ with $a \notin B$. Since $B$ is nonempty, choose $b \in B$. Then $(a, b) \in A \times B$. But $(a, b) \notin B \times A$, because that would require $a \in B$, which is false. Hence $A \times B \ne B \times A$.
