---
id: "calc1-notes-varberg-calculus-c0431-q169"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 169
question_label: "Problem Set 8.4 #35"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q169.py"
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

If $f(x)$ tends to infinity at both $a$ and $b$, then we define

$$\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx,$$

where $c$ is any point between $a$ and $b$, provided of course that both the latter integrals converge. Otherwise, we say that the given integral diverges. Use this to evaluate $\displaystyle\int_{-3}^3\frac{x\,dx}{\sqrt{9-x^2}}$ or show that it diverges.

## Hint

Take $c=0$. On each half substitute $u=9-x^2$.

## Solution

Take $c=0$. With $u=9-x^2$, $du=-2x\,dx$:

$$\int_0^3\frac{x\,dx}{\sqrt{9-x^2}}=\left[-\sqrt{9-x^2}\right]_0^3=0-(-3)=3,$$

$$\int_{-3}^0\frac{x\,dx}{\sqrt{9-x^2}}=\left[-\sqrt{9-x^2}\right]_{-3}^0=-3-0=-3.$$

Both converge, so

$$\int_{-3}^{3}\frac{x\,dx}{\sqrt{9-x^2}}=3-3=\boxed{0}.$$
