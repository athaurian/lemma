---
id: "calc1-notes-varberg-calculus-c0431-q113"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 113
question_label: "Problem Set 8.3 #22"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q113.py"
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

$$\int_1^{\infty} \operatorname{csch} x\,dx$$

## Hint

$\operatorname{csch}x=\dfrac{2}{e^x-e^{-x}}$ and $\int\operatorname{csch}x\,dx=\ln\left|\tanh\frac{x}{2}\right|$.

## Solution

Using $\int\operatorname{csch}x\,dx=\ln\left(\tanh\frac{x}{2}\right)$ for $x>0$:

$$\int_1^{\infty}\operatorname{csch}x\,dx=\left[\ln\left(\tanh\frac{x}{2}\right)\right]_1^{\infty}=0-\ln\left(\tanh\frac12\right).$$

Since $\tanh\frac12=\dfrac{e-1}{e+1}$, the value is

$$\boxed{\ln\frac{e+1}{e-1}}.$$
