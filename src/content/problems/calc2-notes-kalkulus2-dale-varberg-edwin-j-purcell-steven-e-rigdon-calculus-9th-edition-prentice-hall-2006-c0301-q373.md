---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q373"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q373.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-22, find $D_x y$ (see Examples 1 and 2).

$y = e^{1/x^2} + \frac{1}{e^{x^2}}$

## Hint

Write both terms as powers of $e$, then use the chain rule on each.

## Solution

Write $y = e^{x^{-2}} + e^{-x^2}$. Then
$$D_x y = e^{x^{-2}}\left(-2x^{-3}\right) + e^{-x^2}\left(-2x\right) = -\frac{2}{x^3}e^{1/x^2} - 2xe^{-x^2}.$$
Since $e^{-x^2} = \frac{1}{e^{x^2}}$, this is
$$D_x y = -\frac{2}{x^3}e^{1/x^2} - \frac{2x}{e^{x^2}}.$$

$$\boxed{D_x y = -\frac{2}{x^3}e^{1/x^2} - 2xe^{-x^2}}$$

