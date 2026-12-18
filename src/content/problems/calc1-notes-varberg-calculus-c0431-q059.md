---
id: "calc1-notes-varberg-calculus-c0431-q059"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 59
question_label: "Problem Set 8.2 #17"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q059.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to (\pi/2)^-} (5\cos x)^{\tan x}$$

## Hint

The base tends to 0 and the exponent to $+\infty$. Check whether this is indeterminate.

## Solution

As $x\to(\pi/2)^-$, $5\cos x\to 0^+$ and $\tan x\to+\infty$. This is a $0^\infty$ form, which is not indeterminate: a number smaller than 1 raised to ever larger powers tends to 0. Hence

$$\lim_{x\to(\pi/2)^-}(5\cos x)^{\tan x}=\boxed{0}.$$
