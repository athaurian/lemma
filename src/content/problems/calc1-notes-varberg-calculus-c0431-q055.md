---
id: "calc1-notes-varberg-calculus-c0431-q055"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 55
question_label: "Problem Set 8.2 #13"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q055.py"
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

$$\lim_{x \to 0} (\csc x - \cot x)$$

## Hint

Combine over a common denominator: $\csc x-\cot x=\dfrac{1-\cos x}{\sin x}$.

## Solution

$$\csc x-\cot x=\frac{1}{\sin x}-\frac{\cos x}{\sin x}=\frac{1-\cos x}{\sin x}.$$

The form is $0/0$. By l'Hôpital's Rule (or the standard limit $\frac{1-\cos x}{x^2}\to\frac12$ and $\frac{\sin x}{x}\to 1$),

$$\lim_{x\to 0}\frac{1-\cos x}{\sin x}=\lim_{x\to 0}\frac{\sin x}{\cos x}=\boxed{0}.$$
