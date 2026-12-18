---
id: "calc1-notes-varberg-calculus-c0431-q157"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 157
question_label: "Problem Set 8.4 #23"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q157.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)"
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

$$\int_0^{\pi/2} \tan^2 x\sec^2 x\,dx$$

## Hint

$\tan^2x\sec^2x$ is infinite at $\pi/2$; substitute $u=\tan x$.

## Solution

With $u=\tan x$, $du=\sec^2x\,dx$:

$$\int_0^{\pi/2}\tan^2x\sec^2x\,dx=\int_0^{\infty}u^2du=\boxed{\infty}.$$

The integral diverges.
