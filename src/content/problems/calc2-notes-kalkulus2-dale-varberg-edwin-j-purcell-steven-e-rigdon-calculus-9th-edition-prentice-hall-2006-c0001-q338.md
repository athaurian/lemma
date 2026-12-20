---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q338"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q338.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $\left[g^2(\pi) - g(\pi)\right]^{1/3}$ if $g(v) = |11 - 7v|$.

## Hint

First find $g(\pi) = |11 - 7\pi|$. Since $7\pi > 11$, the absolute value equals $7\pi - 11$. Then use $g^2(\pi) = [g(\pi)]^2$.

## Solution

$g(\pi) = |11 - 7\pi| = 7\pi - 11 \approx 21.9911 - 11 = 10.9911$.

$g^2(\pi) = [g(\pi)]^2 = (7\pi - 11)^2 \approx 120.8053$.

$$\left[g^2(\pi) - g(\pi)\right]^{1/3} \approx (120.8053 - 10.9911)^{1/3} = (109.8142)^{1/3} \approx 4.7887.$$

Exact form: $\left[(7\pi - 11)(7\pi - 12)\right]^{1/3}$.
