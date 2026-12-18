---
id: "calc1-notes-varberg-calculus-c0431-q001"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 1
question_label: "Problem Set 8.1 #1"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q001.py"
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

Find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x \to 0} \frac{2x - \sin x}{x}$$

## Hint

Both numerator and denominator tend to 0, so the limit has the form $0/0$. Apply l'Hôpital's Rule once.

## Solution

The form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{2x-\sin x}{x}=\lim_{x\to 0}\frac{2-\cos x}{1}=2-1=\boxed{1}.$$
