---
id: "calc1-notes-varberg-calculus-c0431-q174"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 174
question_label: "Problem Set 8.4 #40"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)"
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

Suppose that $f$ is continuous on $[0,\infty)$ except at $x=1$, where $\lim_{x\to1}|f(x)|=\infty$. How would you define $\displaystyle\int_0^{\infty} f(x)\,dx$?

## Hint

Split the interval at the singular point and at a finite point, requiring each piece to converge.

## Solution

Split at the interior singular point and at a finite point, and require every piece to converge:

$$\int_0^{\infty}f(x)\,dx=\int_0^{1}f(x)\,dx+\int_1^{2}f(x)\,dx+\int_2^{\infty}f(x)\,dx,$$

where

$$\int_0^1 f=\lim_{c\to0^+}\lim_{t\to1^-}\int_c^t f,\qquad \int_1^2 f=\lim_{s\to1^+}\int_s^2 f,\qquad \int_2^{\infty}f=\lim_{b\to\infty}\int_2^b f,$$

provided all three limits exist and are finite. Otherwise the integral diverges. (Any points between the singularities may be used.)
