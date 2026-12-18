---
id: "calc1-notes-varberg-calculus-c0431-q046"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 46
question_label: "Problem Set 8.2 #4"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q046.py"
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

$$\lim_{x \to \infty} \frac{3x}{\ln(100x + e^x)}$$

## Hint

The form is $\infty/\infty$. For large $x$, $100x + e^x \approx e^x$, so the denominator behaves like $x$.

## Solution

The form is $\infty/\infty$. By l'Hôpital's Rule,

$$\lim_{x\to\infty}\frac{3x}{\ln(100x+e^x)}=\lim_{x\to\infty}\frac{3}{\dfrac{100+e^x}{100x+e^x}}.$$

As $x\to\infty$, $\dfrac{100+e^x}{100x+e^x}\to 1$ (divide both by $e^x$). Hence the limit is $\boxed{3}$.
