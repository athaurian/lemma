---
id: "calc1-notes-varberg-calculus-c0431-q168"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 168
question_label: "Problem Set 8.4 #34"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q168.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)"
rubric_files: []
references:
  - kind: problem
    label: Problem 33
    id: calc1-notes-varberg-calculus-c0431-q167
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Use integration by parts and the technique of Problem 33 to transform the improper integral $\displaystyle\int_0^1\frac{dx}{2\sqrt x\,(1+x)}$ into a proper integral.

## Hint

Integrate by parts with $u=\dfrac{1}{1+x}$ and $dv=\dfrac{dx}{2\sqrt x}$.

## Solution

With $u=\dfrac{1}{1+x}$, $dv=\dfrac{dx}{2\sqrt x}$, we get $du=-\dfrac{dx}{(1+x)^2}$ and $v=\sqrt x$. Hence for $0<c<1$,

$$\int_c^1\frac{dx}{2\sqrt x(1+x)}=\left[\frac{\sqrt x}{1+x}\right]_c^1+\int_c^1\frac{\sqrt x}{(1+x)^2}dx=\frac{1}{2}-\frac{\sqrt c}{1+c}+\int_c^1\frac{\sqrt x}{(1+x)^2}dx.$$

Letting $c\to0^+$ gives

$$\int_0^1\frac{dx}{2\sqrt x(1+x)}=\boxed{\frac12+\int_0^1\frac{\sqrt x}{(1+x)^2}dx},$$

a proper integral whose integrand is continuous on $[0,1]$.
