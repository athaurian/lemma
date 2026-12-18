---
id: "calc1-notes-varberg-calculus-c0431-q045"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 45
question_label: "Problem Set 8.2 #3"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q045.py"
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

$$\lim_{x \to \infty} \frac{x^{10000}}{e^x}$$

## Hint

The form is $\infty/\infty$. Apply l'Hôpital's Rule repeatedly: $e^x$ grows faster than any power of $x$.

## Solution

The form is $\infty/\infty$. One application gives $10000x^{9999}/e^x$, the same shape with the power reduced by one. After $10000$ applications the numerator is the constant $10000!$ and the denominator is still $e^x$, so

$$\lim_{x\to\infty}\frac{x^{10000}}{e^x}=\boxed{0}.$$
