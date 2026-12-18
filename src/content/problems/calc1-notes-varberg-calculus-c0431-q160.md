---
id: "calc1-notes-varberg-calculus-c0431-q160"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 160
question_label: "Problem Set 8.4 #26"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q160.py"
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

$$\int_{-3}^{-1} \frac{dx}{x\sqrt{\ln(-x)}}$$

## Hint

Substitute $u=\ln(-x)$, $du=dx/x$. The singularity is at $x=-1$.

## Solution

With $u=\ln(-x)$, $du=\dfrac{dx}{x}$; when $x=-3$, $u=\ln 3$, and when $x\to-1^+$, $u\to0^+$. Hence

$$\int_{-3}^{-1}\frac{dx}{x\sqrt{\ln(-x)}}=\int_{\ln 3}^{0}u^{-1/2}du=\left[2\sqrt u\right]_{\ln3}^{0}=\boxed{-2\sqrt{\ln 3}}.$$

The integral converges to $-2\sqrt{\ln 3}$.
