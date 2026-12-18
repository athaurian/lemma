---
id: "calc1-notes-varberg-calculus-c0431-q172"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 172
question_label: "Problem Set 8.4 #38"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q172.py"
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

Evaluate $\displaystyle\int_{-1}^1\frac{dx}{x^2-\ln|x|}$ or show that it diverges.

## Hint

At $x=0$ the denominator tends to $+\infty$, so the integrand tends to 0; check whether the singularity is removable.

## Solution

As $x\to0$, $x^2-\ln|x|\to+\infty$, so the integrand tends to 0: the integrand is bounded near 0 (it has a removable behaviour there). At $x=\pm1$ the denominator equals 1. Hence the integral is actually proper (the integrand is continuous and bounded on $[-1,0)\cup(0,1]$ and extends continuously at 0). Because the integrand is even,

$$\int_{-1}^1\frac{dx}{x^2-\ln|x|}=2\int_0^1\frac{dx}{x^2-\ln x}\approx \boxed{1.802},$$

where the value is computed numerically (no elementary antiderivative exists).
