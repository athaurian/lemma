---
id: "calc1-notes-varberg-calculus-c0431-q242"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 242
question_label: "Problem Set 8.5 Sample Test #25"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q242.py"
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

$$\int_1^{\infty}\frac{dx}{x^2+x^4}$$

## Hint

$\dfrac{1}{x^2(1+x^2)}=\dfrac{1}{x^2}-\dfrac{1}{1+x^2}$.

## Solution

$$\frac{1}{x^2+x^4}=\frac{1}{x^2}-\frac{1}{1+x^2}.$$

Hence

$$\int_1^{\infty}\left(\frac{1}{x^2}-\frac{1}{1+x^2}\right)dx=\left[-\frac1x-\tan^{-1}x\right]_1^{\infty}=\left(0-\frac{\pi}{2}\right)-\left(-1-\frac{\pi}{4}\right)=\boxed{1-\frac{\pi}{4}}.$$
