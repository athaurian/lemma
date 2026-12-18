---
id: "calc1-notes-varberg-calculus-c0431-q070"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 70
question_label: "Problem Set 8.2 #28"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q070.py"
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

$$\lim_{x \to 0} (\cos x - \sin x)^{1/x}$$

## Hint

This is a $1^\infty$ form. Take logarithms and apply l'Hôpital's Rule.

## Solution

Let $y=(\cos x-\sin x)^{1/x}$, so $\ln y=\dfrac{\ln(\cos x-\sin x)}{x}$, a $0/0$ form. By l'Hôpital's Rule,

$$\ln y\to \frac{-\sin x-\cos x}{\cos x-\sin x}\to \frac{-1}{1}=-1.$$

Hence

$$\lim_{x\to 0}(\cos x-\sin x)^{1/x}=\boxed{e^{-1}}.$$
