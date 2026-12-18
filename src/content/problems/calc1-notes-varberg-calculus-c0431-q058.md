---
id: "calc1-notes-varberg-calculus-c0431-q058"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 58
question_label: "Problem Set 8.2 #16"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q058.py"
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

$$\lim_{x \to 0} (\cos x)^{\csc x}$$

## Hint

This is a $1^\infty$ form. Take logarithms: $\ln y=\csc x\ln(\cos x)=\dfrac{\ln(\cos x)}{\sin x}$.

## Solution

Let $y=(\cos x)^{\csc x}$. Then

$$\ln y=\frac{\ln(\cos x)}{\sin x},$$

an $0/0$ form. By l'Hôpital's Rule,

$$\lim_{x\to 0}\ln y=\lim_{x\to 0}\frac{-\tan x}{\cos x}=0.$$

Hence $\lim_{x\to 0}y=e^0=\boxed{1}$.
