---
id: "calc1-notes-varberg-calculus-c0431-q072"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 72
question_label: "Problem Set 8.2 #30"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q072.py"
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

$$\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x$$

## Hint

This is a $1^\infty$ form. Take logarithms: $\ln y=x\ln(1+1/x)$.

## Solution

Let $y=(1+1/x)^x$. Then

$$\ln y=x\ln\left(1+\frac1x\right)\to 1$$

because $\ln(1+u)\sim u$ with $u=1/x$. Hence

$$\lim_{x\to\infty}\left(1+\frac1x\right)^x=\boxed{e}.$$
