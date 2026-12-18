---
id: "calc1-notes-varberg-calculus-c0431-q010"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 10
question_label: "Problem Set 8.1 #10"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q010.py"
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

$$\lim_{x \to 0} \frac{e^x - e^{-x}}{2\sin x}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule once.

## Solution

The form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{e^x-e^{-x}}{2\sin x}=\lim_{x\to 0}\frac{e^x+e^{-x}}{2\cos x}=\frac{2}{2}=\boxed{1}.$$
