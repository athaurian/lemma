---
id: "calc1-notes-varberg-calculus-c0431-q110"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 110
question_label: "Problem Set 8.3 #19"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q110.py"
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

$$\int_{-\infty}^{\infty} \frac{dx}{x^2+2x+10}$$

## Hint

Complete the square: $x^2+2x+10=(x+1)^2+9$.

## Solution

Complete the square and substitute $u=x+1$:

$$\int_{-\infty}^{\infty}\frac{dx}{(x+1)^2+9}=\int_{-\infty}^{\infty}\frac{du}{u^2+9}=\left[\frac13\tan^{-1}\frac{u}{3}\right]_{-\infty}^{\infty}=\frac13\left(\frac{\pi}{2}-\left(-\frac{\pi}{2}\right)\right)=\boxed{\frac{\pi}{3}}.$$

The integral converges to $\dfrac{\pi}{3}$.
