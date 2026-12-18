---
id: "calc1-notes-varberg-calculus-c0431-q217"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 217
question_label: "Problem Set 8.5 Concepts Test #25"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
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

Respond with true or false: $\displaystyle\int_0^{\pi/4}\frac{\tan x}{x}\,dx$ is an improper integral.

## Hint

What is $\lim_{x\to0}\frac{\tan x}{x}$? Is the integrand unbounded?

## Solution

**False.** $\lim_{x\to0}\dfrac{\tan x}{x}=1$, so the integrand has a removable singularity at 0 and is bounded on $(0,\pi/4]$. Defining the value at 0 to be 1 makes it a proper integral; the singularity is not infinite.
