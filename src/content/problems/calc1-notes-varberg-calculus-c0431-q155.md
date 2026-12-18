---
id: "calc1-notes-varberg-calculus-c0431-q155"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 155
question_label: "Problem Set 8.4 #21"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q155.py"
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

$$\int_0^{\pi/2} \frac{\sin x}{1-\cos x}\,dx$$

## Hint

Near 0, $1-\cos x\sim x^2/2$ and $\sin x\sim x$, so the integrand behaves like $2/x$.

## Solution

An antiderivative is $\ln(1-\cos x)$: indeed $\dfrac{d}{dx}\ln(1-\cos x)=\dfrac{\sin x}{1-\cos x}$. As $x\to0^+$, $\ln(1-\cos x)\to-\infty$, so

$$\int_0^{\pi/2}\frac{\sin x}{1-\cos x}dx=\left[\ln(1-\cos x)\right]_0^{\pi/2}=\ln 1-(-\infty)=\boxed{\infty}.$$

The integral diverges.
