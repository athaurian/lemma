---
id: "calc1-notes-varberg-calculus-c0431-q252"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 252
question_label: "Problem Set 8.5 Sample Test #35"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q252.py"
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

$$\int_0^{\infty}\frac{e^x}{e^{2x}+1}\,dx$$

## Hint

Substitute $u=e^x$.

## Solution

With $u=e^x$, $du=e^xdx$; $x=0\Rightarrow u=1$, $x=\infty\Rightarrow u=\infty$:

$$\int_0^{\infty}\frac{e^xdx}{e^{2x}+1}=\int_1^{\infty}\frac{du}{u^2+1}=\left[\tan^{-1}u\right]_1^{\infty}=\frac{\pi}{2}-\frac{\pi}{4}=\boxed{\frac{\pi}{4}}.$$
