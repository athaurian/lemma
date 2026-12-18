---
id: "calc1-notes-varberg-calculus-c0431-q086"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 86
question_label: "Problem Set 8.2 #44"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q086.py"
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

Find each limit.

(a) $\displaystyle\lim_{x\to 0^+} \left(1+2^x\right)^{1/x}$

(b) $\displaystyle\lim_{x\to 0^-} \left(1+2^x\right)^{1/x}$

(c) $\displaystyle\lim_{x\to \infty} \left(1+2^x\right)^{1/x}$

(d) $\displaystyle\lim_{x\to -\infty} \left(1+2^x\right)^{1/x}$

## Hint

Take logarithms: $\ln y=\dfrac{\ln(1+2^x)}{x}$ and examine each direction separately.

## Solution

Let $\ln y=\dfrac{\ln(1+2^x)}{x}$.

(a) As $x\to 0^+$, $\ln(1+2^x)\to\ln 2>0$ and $x\to 0^+$, so $\ln y\to+\infty$ and $y\to\boxed{\infty}$.

(b) As $x\to 0^-$, $\ln(1+2^x)\to\ln 2>0$ but $x\to 0^-$, so $\ln y\to-\infty$ and $y\to \boxed{0}$.

(c) As $x\to\infty$, $\ln(1+2^x)=\ln(2^x(1+2^{-x}))=x\ln 2+\ln(1+2^{-x})\sim x\ln 2$, so $\ln y\to\ln 2$ and $y\to \boxed{2}$.

(d) As $x\to-\infty$, $2^x\to 0$, so $\ln(1+2^x)\sim 2^x$ and $\ln y\sim 2^x/x\to 0$; hence $y\to \boxed{1}$.
