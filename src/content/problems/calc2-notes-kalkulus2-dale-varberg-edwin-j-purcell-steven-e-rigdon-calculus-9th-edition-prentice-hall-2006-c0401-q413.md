---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q413"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 13
question_label: "7.6 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q413.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int x\sqrt{3x+1}\,dx$

(b) $\int e^{x}\sqrt{3e^{x}+1}\,e^{x}\,dx$

## Hint

For (a) substitute $u = 3x+1$. For (b) substitute $u = 3e^{x}+1$, which turns (b) into the same integral as (a).

## Solution

(a) Let $u = 3x+1$. Then $x = (u-1)/3$ and $dx = du/3$, so

$$\int x\sqrt{3x+1}\,dx = \frac{1}{9}\int (u-1)u^{1/2}\,du = \frac{1}{9}\left(\frac{2}{5}u^{5/2} - \frac{2}{3}u^{3/2}\right) = \frac{2}{135}u^{3/2}(3u-5).$$

Since $3u-5 = 3(3x+1)-5 = 9x-2$,

$$\text{(a)} = \boxed{\frac{2}{135}(3x+1)^{3/2}(9x-2) + C}$$

(b) Let $u = 3e^{x}+1$. Then $e^{x}\,dx = du/3$ and $e^{x} = (u-1)/3$, so

$$\int e^{x}\sqrt{3e^{x}+1}\,e^{x}\,dx = \frac{1}{9}\int (u-1)u^{1/2}\,du = \frac{2}{135}u^{3/2}(3u-5)$$

exactly as in (a). With $u = 3e^{x}+1$,

$$\text{(b)} = \boxed{\frac{2}{135}(3e^{x}+1)^{3/2}(9e^{x}-2) + C}$$
