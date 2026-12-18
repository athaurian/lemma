---
id: "calc1-notes-varberg-calculus-c0431-q232"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 232
question_label: "Problem Set 8.5 Sample Test #15"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q232.py"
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

$$\lim_{x\to0^+}\left(\frac{1}{\sin x}-\frac{1}{x}\right)$$

## Hint

Combine: $\dfrac{x-\sin x}{x\sin x}$ and use $\sin x\sim x-\frac{x^3}{6}$.

## Solution

$$\frac{1}{\sin x}-\frac{1}{x}=\frac{x-\sin x}{x\sin x}\sim\frac{x^3/6}{x^2}=\frac{x}{6}\longrightarrow \boxed{0}.$$
