---
id: "calc1-notes-varberg-calculus-c0431-q191"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 191
question_label: "Problem Set 8.4 #57"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
  - "integral-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q191.py"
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

By interpreting each of the following integrals as an area and then calculating this area by a $y$-integration, evaluate:

(a) $\displaystyle\int_0^1\sqrt{\frac{1-x}{x}}\,dx$

(b) $\displaystyle\int_{-1}^1\sqrt{\frac{1+x}{1-x}}\,dx$

## Hint

Set $y$ equal to the integrand, solve for $x$ as a function of $y$, and compute $\int y\,dx=\int y\,x'(y)\,dy$ over the corresponding $y$-interval.

## Solution

(a) Let $y=\sqrt{\dfrac{1-x}{x}}$, so $y^2=\dfrac{1-x}{x}$, $x=\dfrac{1}{1+y^2}$, $dx=-\dfrac{2y}{(1+y^2)^2}dy$. When $x:0\to1$, $y:\infty\to0$. The area is

$$\int_0^1 y\,dx=\int_{\infty}^{0}y\left(-\frac{2y}{(1+y^2)^2}\right)dy=2\int_0^{\infty}\frac{y^2}{(1+y^2)^2}dy=2\cdot\frac{\pi}{4}=\boxed{\frac{\pi}{2}}.$$

(b) Let $y=\sqrt{\dfrac{1+x}{1-x}}$, so $y^2=\dfrac{1+x}{1-x}$, $x=\dfrac{y^2-1}{y^2+1}$, $dx=\dfrac{4y}{(y^2+1)^2}dy$. When $x:-1\to1$, $y:0\to\infty$. Hence

$$\int_{-1}^1 y\,dx=\int_0^{\infty}y\cdot\frac{4y}{(y^2+1)^2}dy=4\cdot\frac{\pi}{4}=\boxed{\pi}.$$
