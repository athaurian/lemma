---
id: "calc1-notes-varberg-calculus-c0431-q024"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 24
question_label: "Problem Set 8.1 #24"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q024.py"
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

$$\lim_{x \to 0^+} \frac{\displaystyle\int_0^x t\cos t\,dt}{x^2}$$

## Hint

Both numerator and denominator tend to 0. Apply l'Hôpital's Rule and the Fundamental Theorem of Calculus.

## Solution

Let $F(x)=\int_0^x t\cos t\,dt$, so $F'(x)=x\cos x$. By l'Hôpital's Rule,

$$\lim_{x\to 0^+}\frac{F(x)}{x^2}=\lim_{x\to 0^+}\frac{x\cos x}{2x}=\lim_{x\to 0^+}\frac{\cos x}{2}=\boxed{\frac{1}{2}}.$$
