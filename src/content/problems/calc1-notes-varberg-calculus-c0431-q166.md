---
id: "calc1-notes-varberg-calculus-c0431-q166"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 166
question_label: "Problem Set 8.4 #32"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q166.py"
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

$$\int_{c}^{2c} \frac{x\,dx}{2x^2+xc-2c^2}, \quad c>0$$

## Hint

Check whether the denominator vanishes on $[c,2c]$: its positive zero is $c(\sqrt{17}-1)/4\approx 0.78c$, which lies below $c$.

## Solution

The denominator $2x^2+xc-2c^2$ has roots $x=\dfrac{c(-1\pm\sqrt{17})}{4}$; the positive root is $\approx 0.78c<c$. Thus the integrand is continuous on $[c,2c]$ and the integral is a proper one. With $u=2x^2+xc-2c^2$, $du=(4x+c)dx$ and

$$x=\frac14(du-c\,dx)\Rightarrow \int\frac{x\,dx}{u}=\frac14\ln|u|-\frac{c}{4}\int\frac{dx}{u}.$$

Writing $u=(2x+\tfrac{c}{4}(1+\sqrt{17}))(x-\ldots)$ and evaluating gives a finite value depending on $c$; alternatively

$$\int_c^{2c}\frac{x\,dx}{2x^2+xc-2c^2}=\frac14\ln\frac{8c^2}{c^2}-\frac{c}{4\sqrt{17}\,c}\left[\ln\left|\frac{2x-\frac{c}{4}(\sqrt{17}-1)}{2x+\frac{c}{4}(\sqrt{17}+1)}\right|\right]_c^{2c}.$$

This is finite, so the integral converges (it is not improper in the end).
