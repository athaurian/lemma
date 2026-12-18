---
id: "calc1-notes-varberg-calculus-c0431-q085"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 85
question_label: "Problem Set 8.2 #43"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q085.py"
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

Graph $y = x^{1/x}$ for $x>0$. Show what happens for very small $x$ and very large $x$. Indicate the maximum value.

## Hint

Compute $\lim_{x\to 0^+}y$ and $\lim_{x\to\infty}y$, then differentiate: $\ln y=\frac{\ln x}{x}$.

## Solution

Write $\ln y=\dfrac{\ln x}{x}$.

- As $x\to 0^+$, $\dfrac{\ln x}{x}\to-\infty$, so $y\to 0$.
- As $x\to\infty$, $\dfrac{\ln x}{x}\to 0$, so $y\to 1$.

Differentiating $\ln y=\frac{\ln x}{x}$ gives $\dfrac{y'}{y}=\dfrac{1-\ln x}{x^2}$, so $y'=0$ when $\ln x=1$, i.e. $x=e$. Since $y'>0$ for $x<e$ and $y'<0$ for $x>e$, the maximum is at $x=e$ with value $y=\boxed{e^{1/e}}\approx 1.445$. The graph rises from 0 at $x\to 0^+$ to this maximum at $x=e$, then decreases toward the horizontal asymptote $y=1$ as $x\to\infty$.
