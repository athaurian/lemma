---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q366"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q366.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-22, find $D_x y$ (see Examples 1 and 2).

$y = e^{\sqrt{x+2}}$

## Hint

Use the chain rule twice, once for the exponential and once for the square root.

## Solution

The exponent is $u = \sqrt{x+2} = (x+2)^{1/2}$, whose derivative is
$$D_x u = \frac{1}{2}(x+2)^{-1/2} = \frac{1}{2\sqrt{x+2}}.$$
Hence
$$D_x y = e^{\sqrt{x+2}} \cdot \frac{1}{2\sqrt{x+2}} = \frac{e^{\sqrt{x+2}}}{2\sqrt{x+2}}.$$

$$\boxed{D_x y = \frac{e^{\sqrt{x+2}}}{2\sqrt{x+2}}}$$

