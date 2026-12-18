---
id: "calc1-notes-varberg-calculus-c0431-q019"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 19
question_label: "Problem Set 8.1 #19"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q019.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)"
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

$$\lim_{x \to 0} \frac{\tan^{-1} x - x}{8x^3}$$

## Hint

The form is $0/0$. Use $\tan^{-1} x = x - x^3/3 + O(x^5)$, or apply l'Hôpital's Rule three times.

## Solution

The form is $0/0$. Since $\tan^{-1} x = x - \dfrac{x^3}{3} + O(x^5)$,

$$\frac{\tan^{-1} x - x}{8x^3}=\frac{-x^3/3 + O(x^5)}{8x^3}\longrightarrow \boxed{-\frac{1}{24}}.$$
