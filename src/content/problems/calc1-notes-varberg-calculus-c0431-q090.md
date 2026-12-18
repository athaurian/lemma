---
id: "calc1-notes-varberg-calculus-c0431-q090"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 90
question_label: "Problem Set 8.2 #48"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q090.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 440)"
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

Consider $f(x)=n^2xe^{-nx}$.

(a) Graph $f(x)$ for $n=1,2,3,4,5,6$ on $[0,1]$ in the same graph window.

(b) For $x>0$, find $\displaystyle\lim_{n\to\infty}f(x)$.

(c) Evaluate $\displaystyle\int_0^1 f(x)\,dx$ for $n=1,2,3,4,5,6$.

(d) Guess at $\displaystyle\lim_{n\to\infty}\int_0^1 f(x)\,dx$. Then justify your answer rigorously.

## Hint

For fixed $x>0$, $e^{-nx}$ decays exponentially while $n^2x$ grows only polynomially. For the integral use integration by parts.

## Solution

(a) Each $f_n(x)=n^2xe^{-nx}$ vanishes at $x=0$, rises to a maximum at $x=1/n$ of height $n/e$, and decays quickly. As $n$ grows, the spike becomes taller and narrower and moves toward $x=0$.

(b) For fixed $x>0$, $\lim_{n\to\infty} n^2xe^{-nx}=\boxed{0}$ (exponentials dominate powers).

(c) Integrate by parts with $u=x$, $dv=n^2e^{-nx}dx$: $v=-ne^{-nx}$, so

$$\int_0^1 n^2xe^{-nx}dx=\left[-nxe^{-nx}\right]_0^1+\int_0^1 ne^{-nx}dx=-ne^{-n}+\left[-e^{-nx}\right]_0^1=\boxed{1-(n+1)e^{-n}}.$$

(d) Since $(n+1)e^{-n}\to 0$, we guess $\displaystyle\lim_{n\to\infty}\int_0^1 f(x)\,dx=\boxed{1}$. Rigorously, by (c), $1-(n+1)e^{-n}\to 1$ (use $(n+1)e^{-n}\to 0$, which follows from $e^n$ dominating any polynomial). So the limits of the integrals equal 1, even though $f_n(x)\to 0$ pointwise: the mass escapes to 0.
