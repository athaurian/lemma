---
id: "calc1-notes-varberg-calculus-c0318-q021"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q021.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

17. Let $f(x) = ax^2+bx+c$. Show that

$$\int_{m-h}^{m+h} f(x)\,dx \qquad\text{and}\qquad \frac{h}{3}\left[f(m-h)+4f(m)+f(m+h)\right]$$

both have the value $\frac{h}{3}\left[a(6m^2+2h^2)+b(6m)+6c\right]$. This establishes the area formula on which the Parabolic Rule is based.

## Hint

Evaluate the integral with the power rule, then evaluate the three-term weighted sum and compare.

## Solution

**Integral.**

$$\int_{m-h}^{m+h} (ax^2+bx+c)\,dx = \left[a\frac{x^3}{3}+b\frac{x^2}{2}+cx\right]_{m-h}^{m+h}$$

The cubic term gives $\frac{a}{3}\left[(m+h)^3-(m-h)^3\right] = \frac{a}{3}(6m^2h+2h^3)$, the quadratic term gives $\frac{b}{2}(4mh) = 2bmh$, and the constant gives $2ch$. Hence

$$= \frac{h}{3}\left(6am^2+2ah^2\right)+2bmh+2ch = \frac{h}{3}\left[a(6m^2+2h^2)+6bm+6c\right].$$

**Weighted sum.** Since $f(m-h)+f(m+h) = a\left[(m-h)^2+(m+h)^2\right]+2bm+2c = a(2m^2+2h^2)+2bm+2c$ and $4f(m) = 4am^2+4bm+4c$,

$$\frac{h}{3}\left[f(m-h)+4f(m)+f(m+h)\right] = \frac{h}{3}\left[a(6m^2+2h^2)+6bm+6c\right].$$

Both expressions agree.
