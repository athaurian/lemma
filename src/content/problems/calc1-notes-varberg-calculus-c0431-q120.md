---
id: "calc1-notes-varberg-calculus-c0431-q120"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 120
question_label: "Problem Set 8.3 #29"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q120.py"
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

Suppose that a company expects its annual profits $t$ years from now to be $f(t)$ dollars and that interest is considered to be compounded continuously at an annual rate $r$. Then the present value of all future profits can be shown to be

$$
FP=\int_0^{\infty}e^{-rt}f(t)\,dt.
$$

Find $FP$ if $r=0.08$ and $f(t)=100000$.

## Hint

Compute $\int_0^{\infty}100000\,e^{-0.08t}dt$.

## Solution

$$
FP=\int_0^{\infty}100000\,e^{-0.08t}dt=100000\left[\frac{e^{-0.08t}}{-0.08}\right]_0^{\infty}=\frac{100000}{0.08}=\boxed{1{,}250{,}000}.
$$

The present value is \$1{,}250{,}000.
