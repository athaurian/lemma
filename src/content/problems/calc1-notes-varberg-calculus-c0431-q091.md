---
id: "calc1-notes-varberg-calculus-c0431-q091"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 91
question_label: "Problem Set 8.2 #49"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q091.py"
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

Use a CAS to find the absolute maximum and minimum points (if they exist) for $f(x)=x^{25}+x^3+2^xe^{-x}$ on $[0,\infty)$.

## Hint

As $x\to\infty$, $x^{25}$ dominates, so $f\to\infty$. Compute $f'(x)$ and locate its zero numerically.

## Solution

Write $2^xe^{-x}=(2/e)^x$. Then $f(0)=1$, $f(x)\to\infty$ as $x\to\infty$ (since $x^{25}\to\infty$ dominates), and

$$f'(x)=25x^{24}+3x^2+\left(\frac{2}{e}\right)^x\ln\frac{2}{e}.$$

Since $\ln(2/e)=\ln 2-1<0$, $f'(0)<0$, while $f'(x)>0$ for large $x$. Solving $f'(x)=0$ numerically gives $x\approx 0.30$, where $f\approx 0.90$. This is the absolute minimum. There is no absolute maximum on $[0,\infty)$ (the function is unbounded above), and the minimum is not attained at the endpoint since $f(0)=1>f(0.30)$.
