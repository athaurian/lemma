---
id: "calc1-notes-varberg-calculus-c0431-q089"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 89
question_label: "Problem Set 8.2 #47"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q089.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 440)"
rubric_files: []
references:
  - kind: problem
    label: Problem 46
    id: calc1-notes-varberg-calculus-c0431-q088
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Verify the last statement in Problem 46 by calculating each of the following.

(a) $\displaystyle\lim_{t\to 0^+}\left(\frac12 2^t+\frac12 5^t\right)^{1/t}$

(b) $\displaystyle\lim_{t\to 0^+}\left(\frac15 2^t+\frac45 5^t\right)^{1/t}$

(c) $\displaystyle\lim_{t\to 0^+}\left(\frac{1}{10} 2^t+\frac{9}{10} 5^t\right)^{1/t}$

## Hint

Apply the formula $\lim(ax^t+by^t)^{1/t}=x^ay^b$ with $a+b=1$.

## Solution

(a) Here $a=b=\frac12$, $x=2$, $y=5$: the limit is $2^{1/2}5^{1/2}=\boxed{\sqrt{10}}$.

(b) Here $a=\frac15$, $b=\frac45$: the limit is $\boxed{2^{1/5}5^{4/5}}$.

(c) Here $a=\frac{1}{10}$, $b=\frac{9}{10}$: the limit is $\boxed{2^{1/10}5^{9/10}}$.
