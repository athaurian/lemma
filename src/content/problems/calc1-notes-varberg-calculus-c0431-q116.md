---
id: "calc1-notes-varberg-calculus-c0431-q116"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 116
question_label: "Problem Set 8.3 #25"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q116.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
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

Find the area of the region under the curve $y=\dfrac{2}{4x^2-1}$ to the right of $x=1$. Hint: Use partial fractions.

## Hint

$\dfrac{2}{4x^2-1}=\dfrac{1}{2x-1}-\dfrac{1}{2x+1}$.

## Solution

$$\frac{2}{4x^2-1}=\frac{1}{2x-1}-\frac{1}{2x+1}.$$

Hence the area is

$$\int_1^{\infty}\left(\frac{1}{2x-1}-\frac{1}{2x+1}\right)dx=\lim_{b\to\infty}\left[\frac12\ln\frac{2x-1}{2x+1}\right]_1^{b}=0-\frac12\ln\frac13=\boxed{\frac{\ln 3}{2}}.$$
