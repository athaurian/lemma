---
id: "calc1-notes-varberg-calculus-c0431-q179"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 179
question_label: "Problem Set 8.4 #45"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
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

Is $\displaystyle\int_0^1 \frac{\sin x}{x}\,dx$ an improper integral? Explain.

## Hint

What is $\lim_{x\to0}\frac{\sin x}{x}$? Is the integrand unbounded?

## Solution

No (not in the sense of an infinite integrand). Since $\lim_{x\to0}\dfrac{\sin x}{x}=1$, the integrand has a removable discontinuity at 0 and is bounded on $(0,1]$. Defining the value at 0 to be 1 makes it continuous on $[0,1]$, so the integral is an ordinary proper integral (the singularity is removable, not infinite).
