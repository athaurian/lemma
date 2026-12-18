---
id: "calc1-notes-varberg-calculus-c0431-q054"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 54
question_label: "Problem Set 8.2 #12"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q054.py"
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

$$\lim_{x \to 0} 3x^2\csc^2 x$$

## Hint

Write $\csc^2 x = 1/\sin^2 x$ and use $\lim_{x\to 0}\frac{\sin x}{x}=1$.

## Solution

$$3x^2\csc^2 x=3\left(\frac{x}{\sin x}\right)^2\longrightarrow 3\cdot 1^2=\boxed{3}.$$
