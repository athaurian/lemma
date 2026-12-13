---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q163"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 37
question_label: "37"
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

37. If $f$ and $f \circ g$ are onto, does it follow that $g$ is onto? Justify your answer.

## Hint

No. $f$ can compensate for elements of $B$ that $g$ misses, as long as it maps them to values already hit.

## Solution

No. Counterexample: $A = C = \{1\}$, $B = \{1, 2\}$, $g : A \to B$ with $g(1) = 1$, and $f : B \to C$ with $f(1) = f(2) = 1$.

Then $f$ is onto $\{1\}$ and $f \circ g$ (sending 1 to 1) is onto, but $g$ is not onto because $2 \in B$ has no preimage.
