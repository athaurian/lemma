---
id: "calc1-notes-varberg-calculus-c0431-q127"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 127
question_label: "Problem Set 8.3 #36"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q127.py"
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

In electromagnetic theory, the magnetic potential $u$ at a point on the axis of a circular coil is given by

$$u=Ar\int_a^{\infty}\frac{dx}{(r^2+x^2)^{3/2}}$$

where $A$, $r$, and $a$ are constants. Evaluate $u$.

## Hint

Use $\int\dfrac{dx}{(r^2+x^2)^{3/2}}=\dfrac{x}{r^2\sqrt{r^2+x^2}}$.

## Solution

Since

$$\int\frac{dx}{(r^2+x^2)^{3/2}}=\frac{x}{r^2\sqrt{r^2+x^2}},$$

we get

$$u=Ar\left[\frac{x}{r^2\sqrt{r^2+x^2}}\right]_a^{\infty}=Ar\left(\frac{1}{r^2}-\frac{a}{r^2\sqrt{r^2+a^2}}\right)=\boxed{\frac{A}{r}\left(1-\frac{a}{\sqrt{r^2+a^2}}\right)}.$$
