---
id: "calc1-notes-varberg-calculus-c0431-q063"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 63
question_label: "Problem Set 8.2 #21"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q063.py"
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

$$\lim_{x \to \pi/2} (\sin x)^{\cos x}$$

## Hint

The base tends to 1 and the exponent to 0. Is this indeterminate?

## Solution

As $x\to\pi/2$, $\sin x\to 1$ and $\cos x\to 0$. Since $1^0=1$ and the function is continuous at this combination, this is not an indeterminate form:

$$\lim_{x\to\pi/2}(\sin x)^{\cos x}=\boxed{1}.$$
