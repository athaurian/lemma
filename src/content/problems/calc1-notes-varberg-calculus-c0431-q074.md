---
id: "calc1-notes-varberg-calculus-c0431-q074"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 74
question_label: "Problem Set 8.2 #32"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q074.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)"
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

$$\lim_{x \to 1} \left(\frac{1}{x-1} - \frac{1}{\ln x}\right)$$

## Hint

This is an $\infty-\infty$ form. Combine the fractions and use $\ln x = (x-1) - \frac{(x-1)^2}{2}+\cdots$

## Solution

Let $u=x-1$, so $\ln x=\ln(1+u)=u-\dfrac{u^2}{2}+\dfrac{u^3}{3}-\cdots$. Then

$$\frac{1}{u}-\frac{1}{\ln(1+u)}=\frac{\ln(1+u)-u}{u\ln(1+u)}.$$

The numerator is $-\dfrac{u^2}{2}+O(u^3)$ and the denominator is $u\left(u+O(u^2)\right)=u^2+O(u^3)$. Hence the quotient tends to $-\dfrac{1}{2}$:

$$\lim_{x\to 1}\left(\frac{1}{x-1}-\frac{1}{\ln x}\right)=\boxed{-\frac{1}{2}}.$$
