---
id: "calc1-notes-varberg-calculus-c0431-q061"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 61
question_label: "Problem Set 8.2 #19"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q061.py"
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

$$\lim_{x \to 0} (x + e^{x/3})^{3/x}$$

## Hint

This is a $1^\infty$ form. Take logarithms and use $\ln u\sim u-1$ with $u=x+e^{x/3}\to 1$.

## Solution

Let $y=(x+e^{x/3})^{3/x}$. Then

$$\ln y=\frac{3}{x}\ln(x+e^{x/3}).$$

Since $u=x+e^{x/3}\to 1$, use $\ln u\sim u-1$: $\ln(x+e^{x/3})\sim x+e^{x/3}-1\sim x+\dfrac{x}{3}=\dfrac{4x}{3}$ (using $e^{x/3}=1+x/3+O(x^2)$). Hence

$$\ln y\to \frac{3}{x}\cdot\frac{4x}{3}=4,$$

and $\lim_{x\to 0}y=\boxed{e^4}$.
