---
id: "calc1-notes-varberg-calculus-c0431-q084"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 84
question_label: "Problem Set 8.2 #42"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q084.py"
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

(a) $\displaystyle\lim_{x\to 0^+} x^x$

(b) $\displaystyle\lim_{x\to 0^+} \left(x^x\right)^x$

(c) $\displaystyle\lim_{x\to 0^+} x^{1/x^x}$

(d) $\displaystyle\lim_{x\to 0^+} \left(\frac{1}{x^x}\right)^x$

(e) $\displaystyle\lim_{x\to 0^+} x^{x^x}$

## Hint

First establish $x^x\to 1$; then each power simplifies. For example $x^{x^x}=\exp(x^x\ln x)$ with $x^x\ln x\to -\infty$.

## Solution

First, $x^x=e^{x\ln x}\to e^0=1$.

(a) $x^x\to \boxed{1}$.

(b) $(x^x)^x=x^{x^2}=e^{x^2\ln x}\to e^0=\boxed{1}$.

(c) Since $x^x\to 1$, the exponent $1/x^x\to 1$, so $x^{1/x^x}\to 0^1=\boxed{0}$.

(d) $(1/x^x)^x=x^{-x^2}=e^{-x^2\ln x}\to e^0=\boxed{1}$.

(e) $x^{x^x}=\exp(x^x\ln x)$ and $x^x\ln x\sim \ln x\to-\infty$, so the limit is $\boxed{0}$.
