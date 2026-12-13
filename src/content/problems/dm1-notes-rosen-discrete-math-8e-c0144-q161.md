---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q161"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

35. Find an example of functions $f$ and $g$ such that $f \circ g$ is a bijection, but $g$ is not onto and $f$ is not one-to-one.

## Hint

Take $A$ and $C$ small and $B$ larger: $g : A \to B$ can miss elements of $B$, and $f : B \to C$ can identify elements of $B$, as long as the composition $A \to C$ is a bijection.

## Solution

Let $A = C = \{1\}$ and $B = \{1, 2\}$, with $g : A \to B$, $g(1) = 1$, and $f : B \to C$, $f(1) = f(2) = 1$.

Then $g$ is not onto ($2 \in B$ has no preimage), $f$ is not one-to-one ($f(1) = f(2)$), but $f \circ g : \{1\} \to \{1\}$, $(f \circ g)(1) = 1$, is a bijection.
