---
id: "calc1-notes-varberg-calculus-c0431-q008"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 8
question_label: "Problem Set 8.1 #8"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q008.py"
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

$$\lim_{x \to 1} \frac{\ln x^2}{x^2 - 1}$$

## Hint

The form is $0/0$. Simplify $\ln x^2 = 2\ln x$ for $x>0$ and apply l'Hôpital's Rule.

## Solution

The form is $0/0$. Since $\ln x^2=2\ln x$ near $x=1$,

$$\lim_{x\to 1}\frac{2\ln x}{x^2-1}=\lim_{x\to 1}\frac{2/x}{2x}=\lim_{x\to 1}\frac{1}{x^2}=\boxed{1}.$$
