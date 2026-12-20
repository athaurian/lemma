---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q025"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 72
question_label: "7.2 Exercise 72"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q025.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral $\int \cot x \csc^2 x \, dx$ by parts in two different ways:

(a) By differentiating $\cot x$ (b) By differentiating $\csc x$

(c) Show that the two results are equivalent up to a constant.

## Hint

In each part choose $u$ to be the factor named, and the remaining factor together with $dx$ as $dv$.

## Solution

(a) Take $u = \cot x$ and $dv = \csc^2 x \, dx$, so $du = -\csc^2 x \, dx$ and $v = -\cot x$. Then

$$I = -\cot^2 x - \int (-\cot x)(-\csc^2 x)\,dx = -\cot^2 x - I,$$

so $2I = -\cot^2 x$ and $I = -\frac{1}{2}\cot^2 x + C$.

(b) Take $u = \csc x$ and $dv = \cot x \csc x \, dx$, so $du = -\csc x \cot x \, dx$ and $v = -\csc x$. Then

$$I = -\csc^2 x - \int (-\csc x)(-\csc x \cot x)\,dx = -\csc^2 x - I,$$

so $2I = -\csc^2 x$ and $I = -\frac{1}{2}\csc^2 x + C$.

(c) Since $\csc^2 x = 1 + \cot^2 x$,

$$-\frac{1}{2}\csc^2 x = -\frac{1}{2}\cot^2 x - \frac{1}{2},$$

so the two antiderivatives differ only by the constant $-\frac{1}{2}$, which is absorbed into $C$. Thus

$$\boxed{\int \cot x \csc^2 x \, dx = -\frac{1}{2}\cot^2 x + C = -\frac{1}{2}\csc^2 x + C'}.$$

