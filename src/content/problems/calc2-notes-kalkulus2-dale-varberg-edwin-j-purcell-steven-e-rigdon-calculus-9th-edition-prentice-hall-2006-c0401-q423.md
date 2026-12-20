---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q423"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 23
question_label: "7.6 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q423.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{y}{\sqrt{3y+5}}\,dy$

(b) $\int \frac{\sin t\cos t}{\sqrt{3\sin t+5}}\,dt$

## Hint

For (a) substitute $u = 3y+5$. For (b) substitute $u = 3\sin t+5$.

## Solution

(a) Let $u = 3y+5$. Then $y = (u-5)/3$ and $dy = du/3$, so

$$\int \frac{y}{\sqrt{3y+5}}\,dy = \frac{1}{9}\int \frac{u-5}{\sqrt{u}}\,du = \frac{1}{9}\left(\frac{2}{3}u^{3/2}-10u^{1/2}\right) = \frac{2}{27}u^{1/2}(u-15).$$

Since $u-15 = 3y-10$,

$$\text{(a)} = \boxed{\frac{2}{27}(3y-10)\sqrt{3y+5} + C}$$

(b) Let $u = 3\sin t+5$. Then $du = 3\cos t\,dt$ and $\sin t = (u-5)/3$, so

$$\int \frac{\sin t\cos t}{\sqrt{3\sin t+5}}\,dt = \frac{1}{9}\int \frac{u-5}{\sqrt{u}}\,du = \frac{2}{27}u^{1/2}(u-15),$$

by the computation in (a). Hence

$$\text{(b)} = \boxed{\frac{2}{27}(3\sin t-10)\sqrt{3\sin t+5} + C}$$
