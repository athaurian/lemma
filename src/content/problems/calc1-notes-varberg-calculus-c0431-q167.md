---
id: "calc1-notes-varberg-calculus-c0431-q167"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 167
question_label: "Problem Set 8.4 #33"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q167.py"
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

It is often possible to change an improper integral into a proper one by using integration by parts. Consider

$$\lim_{c\to 0^+}\int_c^1\frac{dx}{\sqrt x\,(1+x)}.$$

Use integration by parts on the interval $[c,1]$ where $0<c<1$ to show that

$$\int_c^1\frac{dx}{\sqrt x\,(1+x)}=1-\frac{2\sqrt c}{c+1}+2\int_c^1\frac{\sqrt x}{(1+x)^2}\,dx$$

and thus conclude that upon taking the limit as $c\to 0$ an improper integral can be turned into a proper integral.

## Hint

Take $u=\dfrac{1}{1+x}$, $dv=\dfrac{dx}{\sqrt x}$, so $du=-\dfrac{dx}{(1+x)^2}$, $v=2\sqrt x$.

## Solution

With $u=\dfrac{1}{1+x}$ and $dv=x^{-1/2}dx$, we have $du=-\dfrac{dx}{(1+x)^2}$ and $v=2\sqrt x$. Integration by parts gives

$$\int_c^1\frac{dx}{\sqrt x(1+x)}=\left[\frac{2\sqrt x}{1+x}\right]_c^1+2\int_c^1\frac{\sqrt x}{(1+x)^2}dx=1-\frac{2\sqrt c}{1+c}+2\int_c^1\frac{\sqrt x}{(1+x)^2}dx.$$

As $c\to0^+$, the last integral has a finite continuous integrand on $[0,1]$ (the integrand tends to $\sqrt0=0$), so it converges, and $\dfrac{2\sqrt c}{1+c}\to0$. Hence

$$\lim_{c\to0^+}\int_c^1\frac{dx}{\sqrt x(1+x)}=1+2\int_0^1\frac{\sqrt x}{(1+x)^2}dx,$$

a proper integral, as claimed.
