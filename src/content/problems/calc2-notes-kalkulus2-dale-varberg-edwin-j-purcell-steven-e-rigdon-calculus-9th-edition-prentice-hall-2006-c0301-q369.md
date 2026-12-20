---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q369"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q369.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-22, find $D_x y$ (see Examples 1 and 2).

$y = e^{x/\ln x}$

## Hint

Use the chain rule, and differentiate the exponent $x/\ln x$ with the quotient rule.

## Solution

Let $u = \frac{x}{\ln x}$. By the quotient rule,
$$D_x u = \frac{1 \cdot \ln x - x \cdot \frac{1}{x}}{(\ln x)^2} = \frac{\ln x - 1}{(\ln x)^2}.$$
Therefore
$$D_x y = e^{x/\ln x} \cdot \frac{\ln x - 1}{(\ln x)^2}.$$

$$\boxed{D_x y = \frac{\ln x - 1}{(\ln x)^2}\,e^{x/\ln x}}$$

