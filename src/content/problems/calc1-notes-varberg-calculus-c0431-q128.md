---
id: "calc1-notes-varberg-calculus-c0431-q128"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 128
question_label: "Problem Set 8.3 #37"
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

There is a subtlety in the definition of $\displaystyle\int_{-\infty}^{\infty} f(x)\,dx$ that is illustrated by the following: Show that

(a) $\displaystyle\int_{-\infty}^{\infty}\sin x\,dx$ diverges and

(b) $\displaystyle\lim_{a\to\infty}\int_{-a}^{a}\sin x\,dx=0$.

## Hint

For (a) compute each half separately. For (b) note that $\sin$ is odd, so the integral over $[-a,a]$ vanishes.

## Solution

(a) $\int_0^{\infty}\sin x\,dx=\lim_{b\to\infty}(1-\cos b)$, which does not exist; similarly $\int_{-\infty}^0\sin x\,dx$ does not exist. Since the definition requires both halves to converge, the integral diverges.

(b) Because $\sin$ is odd,

$$\int_{-a}^{a}\sin x\,dx=\boxed{0}\quad\text{for every }a,$$

so the limit as $a\to\infty$ is 0. This shows that the symmetric limit (the Cauchy principal value) can exist while the improper integral diverges.
