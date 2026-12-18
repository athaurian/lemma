---
id: "calc1-notes-varberg-calculus-c0431-q187"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 187
question_label: "Problem Set 8.4 #53"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q187.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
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

(Gamma Function) Let $\Gamma(n)=\displaystyle\int_0^{\infty}x^{n-1}e^{-x}\,dx$, $n>0$. This integral converges by Problems 51 and 52. Show each of the following (note that the gamma function is defined for every positive real number $n$):

(a) $\Gamma(1)=1$

(b) $\Gamma(n+1)=n\Gamma(n)$

(c) $\Gamma(n+1)=n!$, if $n$ is a positive integer.

## Hint

For (a) compute $\int_0^\infty e^{-x}dx$. For (b) integrate by parts with $u=x^n$, $dv=e^{-x}dx$. For (c) iterate (b).

## Solution

(a) $\Gamma(1)=\int_0^{\infty}e^{-x}dx=\boxed{1}$.

(b) Integrate by parts with $u=x^n$, $dv=e^{-x}dx$, so $du=nx^{n-1}dx$, $v=-e^{-x}$:

$$\Gamma(n+1)=\int_0^{\infty}x^ne^{-x}dx=\left[-x^ne^{-x}\right]_0^{\infty}+n\int_0^{\infty}x^{n-1}e^{-x}dx=\boxed{n\Gamma(n)}.$$

(The boundary term vanishes because $e^{-x}$ dominates any power.)

(c) For a positive integer $n$, iterating (b): $\Gamma(n+1)=n\Gamma(n)=n(n-1)\cdots1\cdot\Gamma(1)=\boxed{n!}$.
