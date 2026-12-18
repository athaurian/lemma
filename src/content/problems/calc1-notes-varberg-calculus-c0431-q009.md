---
id: "calc1-notes-varberg-calculus-c0431-q009"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 9
question_label: "Problem Set 8.1 #9"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q009.py"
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
audit_notes:
  - "The printed denominator is a small stacked fraction followed by pi - x, read as pi/2 - x."
---

## Problem

$$\lim_{x \to \pi/2} \frac{[\ln(\sin x)]^3}{\frac{\pi}{2} - x}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule; the derivative of $\ln(\sin x)$ is $\cot x$.

## Solution

The form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to \pi/2}\frac{[\ln(\sin x)]^3}{\frac{\pi}{2}-x}=\lim_{x\to \pi/2}\frac{3[\ln(\sin x)]^2\cot x}{-1}=\boxed{0},$$

since $\ln(\sin(\pi/2))=\ln 1=0$.
