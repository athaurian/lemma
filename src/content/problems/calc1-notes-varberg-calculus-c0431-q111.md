---
id: "calc1-notes-varberg-calculus-c0431-q111"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 111
question_label: "Problem Set 8.3 #20"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q111.py"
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

$$\int_{-\infty}^{\infty} \frac{x}{e^{2|x|}}\,dx$$

## Hint

The integrand is odd and the integrals over each half converge absolutely; split at 0.

## Solution

Split at 0. For $x\ge 0$, $\int_0^{\infty}xe^{-2x}dx=\dfrac14$ (integration by parts). For $x\le 0$, substituting $u=-x$ gives $\int_{-\infty}^0 xe^{2x}dx=-\dfrac14$. Hence

$$\int_{-\infty}^{\infty}\frac{x}{e^{2|x|}}dx=\frac14-\frac14=\boxed{0}.$$

The integral converges to $0$ (the integrand is odd).
