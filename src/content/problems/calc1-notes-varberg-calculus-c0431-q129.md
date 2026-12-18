---
id: "calc1-notes-varberg-calculus-c0431-q129"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 129
question_label: "Problem Set 8.3 #38"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q129.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 449)"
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

Consider an infinitely long wire coinciding with the positive $x$-axis and having mass density $\delta(x)=(1+x^2)^{-1}$, $0\le x<\infty$.

(a) Calculate the total mass of the wire.

(b) Show that this wire does not have a center of mass.

## Hint

(a) $\int_0^\infty\frac{dx}{1+x^2}=\frac{\pi}{2}$. (b) The center of mass would need $\int_0^\infty x\delta(x)dx$, which diverges.

## Solution

(a) $$m=\int_0^{\infty}\frac{dx}{1+x^2}=\left[\tan^{-1}x\right]_0^{\infty}=\boxed{\frac{\pi}{2}}.$$

(b) The center of mass is $\bar x=\dfrac{1}{m}\int_0^{\infty}x\,\delta(x)\,dx$, but

$$\int_0^{\infty}\frac{x\,dx}{1+x^2}=\left[\frac12\ln(1+x^2)\right]_0^{\infty}=\infty.$$

Since this moment is infinite, the wire has no (finite) center of mass.
