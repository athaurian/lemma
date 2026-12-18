---
id: "calc1-notes-varberg-calculus-c0431-q161"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 161
question_label: "Problem Set 8.4 #27"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q161.py"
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

$$\int_0^{\ln 3} \frac{e^x\,dx}{2e^x-1}$$

## Hint

Substitute $u=2e^x-1$; the denominator vanishes at $x=-\ln 2$, outside the interval.

## Solution

With $u=2e^x-1$, $du=2e^xdx$; $x=0\Rightarrow u=1$, $x=\ln3\Rightarrow u=5$:

$$\int_0^{\ln3}\frac{e^xdx}{2e^x-1}=\frac12\int_1^5\frac{du}{u}=\boxed{\frac12\ln 5}.$$

The integral converges to $\dfrac{\ln5}{2}$.
