---
id: "calc1-notes-varberg-calculus-c0431-q051"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 51
question_label: "Problem Set 8.2 #9"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q051.py"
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

$$\lim_{x \to 0^+} \frac{\cot x}{2 - \ln x}$$

## Hint

The form is $\infty/\infty$. Apply l'Hôpital's Rule and simplify.

## Solution

As $x\to 0^+$, $\cot x\to\infty$ and $2-\ln x\to\infty$. By l'Hôpital's Rule,

$$\lim_{x\to 0^+}\frac{\cot x}{2-\ln x}=\lim_{x\to 0^+}\frac{-\csc^2 x}{-1/x}=\lim_{x\to 0^+}\frac{x}{\sin^2 x}.$$

Since $\sin x\sim x$, this is $\lim_{x\to 0^+}\frac{1}{x}=\boxed{\infty}$.
