---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q371"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q371.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-22, find $D_x y$ (see Examples 1 and 2).

$y = e^{x^2 \ln x}$

## Hint

Use the chain rule, and differentiate the exponent $x^2 \ln x$ with the product rule.

## Solution

For $x > 0$, let $u = x^2 \ln x$. Then
$$D_x u = 2x\ln x + x^2 \cdot \frac{1}{x} = 2x\ln x + x = x(2\ln x + 1).$$
Hence
$$D_x y = x(2\ln x + 1)e^{x^2\ln x}.$$

$$\boxed{D_x y = x(2\ln x + 1)e^{x^2\ln x}}$$

