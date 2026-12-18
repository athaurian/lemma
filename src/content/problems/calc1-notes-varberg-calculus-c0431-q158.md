---
id: "calc1-notes-varberg-calculus-c0431-q158"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 158
question_label: "Problem Set 8.4 #24"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q158.py"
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

$$\int_0^{\pi/4} \frac{\sec^2 x}{(\tan x-1)^2}\,dx$$

## Hint

Substitute $u=\tan x$; the singularity is at $x=\pi/4$.

## Solution

With $u=\tan x$, $du=\sec^2x\,dx$:

$$\int_0^{\pi/4}\frac{\sec^2x}{(\tan x-1)^2}dx=\int_0^1\frac{du}{(u-1)^2}=\left[-\frac{1}{u-1}\right]_0^1=\boxed{\infty}.$$

The integral diverges.
