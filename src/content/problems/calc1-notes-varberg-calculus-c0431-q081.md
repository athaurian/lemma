---
id: "calc1-notes-varberg-calculus-c0431-q081"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 81
question_label: "Problem Set 8.2 #39"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q081.py"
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

$$\lim_{x \to \infty} \frac{\displaystyle\int_1^x (1+e^{-t})\,dt}{x}$$

## Hint

The form is $\infty/\infty$. Apply l'Hôpital's Rule with the Fundamental Theorem of Calculus.

## Solution

Let $F(x)=\int_1^x(1+e^{-t})\,dt$, so $F'(x)=1+e^{-x}$ and $F(x)\to\infty$. By l'Hôpital's Rule,

$$\lim_{x\to\infty}\frac{F(x)}{x}=\lim_{x\to\infty}\frac{1+e^{-x}}{1}=\boxed{1}.$$
