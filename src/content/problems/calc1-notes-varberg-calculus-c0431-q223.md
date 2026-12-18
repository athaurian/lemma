---
id: "calc1-notes-varberg-calculus-c0431-q223"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 223
question_label: "Problem Set 8.5 Sample Test #6"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q223.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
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

$$\lim_{x\to1^-}\frac{\ln(1-x)}{\cot \pi x}$$

## Hint

As $x\to1^-$, both numerator and denominator tend to $-\infty$. Apply l'Hôpital's Rule.

## Solution

The form is $\infty/\infty$ (both negative). By l'Hôpital's Rule,

$$\lim_{x\to1^-}\frac{\ln(1-x)}{\cot\pi x}=\lim_{x\to1^-}\frac{-\frac{1}{1-x}}{-\pi\csc^2\pi x}.$$

Since $\csc^2\pi x\sim\dfrac{1}{\pi^2(x-1)^2}$, the quotient is $\sim\dfrac{1}{1-x}\cdot\pi(x-1)^2=-\pi(1-x)\to0$. Hence the limit is $\boxed{0}$.
