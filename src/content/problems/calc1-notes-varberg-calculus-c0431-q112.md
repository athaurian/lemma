---
id: "calc1-notes-varberg-calculus-c0431-q112"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 112
question_label: "Problem Set 8.3 #21"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q112.py"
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

$$\int_{-\infty}^{\infty} \operatorname{sech} x\,dx$$

Hint: Use a table of integrals or a CAS.

## Hint

$\operatorname{sech}x = \dfrac{2}{e^x+e^{-x}}$ and $\int\operatorname{sech}x\,dx=2\tan^{-1}(e^x)$.

## Solution

Since $\operatorname{sech}x=\dfrac{2e^x}{e^{2x}+1}$, substitute $u=e^x$:

$$\int\operatorname{sech}x\,dx=\int\frac{2\,du}{u^2+1}=2\tan^{-1}(e^x).$$

Hence

$$\int_{-\infty}^{\infty}\operatorname{sech}x\,dx=\left[2\tan^{-1}(e^x)\right]_{-\infty}^{\infty}=2\cdot\frac{\pi}{2}-0=\boxed{\pi}.$$
