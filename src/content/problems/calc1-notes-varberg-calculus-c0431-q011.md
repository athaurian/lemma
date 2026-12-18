---
id: "calc1-notes-varberg-calculus-c0431-q011"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 11
question_label: "Problem Set 8.1 #11"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q011.py"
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

$$\lim_{t \to 1} \frac{t - t^2}{\ln t}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule.

## Solution

The form is $0/0$. By l'Hôpital's Rule,

$$\lim_{t\to 1}\frac{t-t^2}{\ln t}=\lim_{t\to 1}\frac{1-2t}{1/t}=\lim_{t\to 1}\,t(1-2t)=\boxed{-1}.$$
