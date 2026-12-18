---
id: "calc1-notes-varberg-calculus-c0431-q062"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 62
question_label: "Problem Set 8.2 #20"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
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
audit_notes:
  - "The base is negative near pi/2, so the power is understood in the limiting sense (equivalently using the absolute value of the base)."
---

## Problem

$$\lim_{x \to (\pi/2)^-} (\cos 2x)^{x - \pi/2}$$

## Hint

What do the base and the exponent approach as $x\to\pi/2$?

## Solution

As $x\to\pi/2$, $\cos 2x\to\cos\pi=-1$ and $x-\pi/2\to 0$. This is not one of the seven indeterminate forms: the base is bounded away from 0 in modulus and the exponent tends to 0, so the power tends to $(-1)^0=1$. Hence

$$\lim_{x\to(\pi/2)^-}(\cos 2x)^{x-\pi/2}=\boxed{1}.$$
