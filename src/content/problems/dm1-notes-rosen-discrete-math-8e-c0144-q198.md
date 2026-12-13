---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q198"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 72
question_label: "72"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

72. Suppose that $f$ is an invertible function from $Y$ to $Z$ and $g$ is an invertible function from $X$ to $Y$. Show that the inverse of the composition $f \circ g$ is given by $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$.

## Hint

Verify the defining property of an inverse: compose $g^{-1} \circ f^{-1}$ with $f \circ g$ and get the identity, using associativity of composition.

## Solution

Use associativity of composition ($h \circ (k \circ l) = (h \circ k) \circ l$) and $f^{-1} \circ f = \mathrm{id}_Z$, $g^{-1} \circ g = \mathrm{id}_Y$:

$(f \circ g) \circ (g^{-1} \circ f^{-1}) = f \circ (g \circ g^{-1}) \circ f^{-1} = f \circ \mathrm{id}_Y \circ f^{-1} = f \circ f^{-1} = \mathrm{id}_Z$.

$(g^{-1} \circ f^{-1}) \circ (f \circ g) = g^{-1} \circ (f^{-1} \circ f) \circ g = g^{-1} \circ \mathrm{id}_Y \circ g = g^{-1} \circ g = \mathrm{id}_X$.

So $g^{-1} \circ f^{-1}$ is a two-sided inverse of $f \circ g$, hence $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$.
