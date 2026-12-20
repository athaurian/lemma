---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q414"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "7.6 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q414.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int 2t\sqrt{3-4t}\,dt$

(b) $\int \cos t\sqrt{3-4\cos t}\,\sin t\,dt$

## Hint

For (a) substitute $u = 3-4t$. For (b) substitute $u = \cos t$.

## Solution

(a) Let $u = 3-4t$. Then $t = (3-u)/4$ and $dt = -du/4$, so

$$\int 2t\sqrt{3-4t}\,dt = -\frac{1}{8}\int (3-u)u^{1/2}\,du = -\frac{1}{8}\left(2u^{3/2} - \frac{2}{5}u^{5/2}\right) = \frac{u^{3/2}(u-5)}{20}.$$

Since $u-5 = 3-4t-5 = -4t-2 = -2(2t+1)$,

$$\text{(a)} = \boxed{-\frac{1}{10}(2t+1)(3-4t)^{3/2} + C}$$

(b) Let $u = \cos t$, so $du = -\sin t\,dt$. Then

$$\int \cos t\sqrt{3-4\cos t}\,\sin t\,dt = -\int u\sqrt{3-4u}\,du = \frac{(3-4u)^{3/2}(2u+1)}{20},$$

where the last step uses the antiderivative found in (a). Hence

$$\text{(b)} = \boxed{\frac{1}{20}(2\cos t+1)(3-4\cos t)^{3/2} + C}$$
