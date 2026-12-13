---
id: calc1-notes-varberg-calculus-c0318-q127
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: other
assessment_title: Calculus Early Transcendentals 6 - Review & Preview Problems
paper_slug: varberg-calculus-6-review-preview
question_number: 5
question_label: '5'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 327)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q128
duplicate_of: calc1-notes-varberg-calculus-c0318-q128
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
- Figure reproduced as a monochrome raster crop of the source figure.
---

## Problem

In Problems 1-6, find the length of the solid green line.

The figure graphs $y=x^2$ and marks the chord from $(x,x^2)$ to $(x+h,(x+h)^2)$.

![Figure for Review & Preview problem 5](/diagrams/calc1-notes-varberg-calculus-c0318-q127-fig1-fallback.png)

## Hint

The chord is the hypotenuse of a right triangle with legs $h$ and $f(x+h)-f(x)$.

## Solution

The horizontal leg is $h$ and the vertical leg is $(x+h)^2-x^2 = h(2x+h)$; hence the length is

$$\sqrt{h^2+h^2(2x+h)^2} = \boxed{h\sqrt{1+(2x+h)^2}}.$$
