---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q417"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 17
question_label: "7.6 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q417.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int x^2\sqrt{9-2x^2}\,dx$

(b) $\int \sin^2 x\cos x\sqrt{9-2\sin^2 x}\,dx$

## Hint

For (a) use $x = \frac{3}{\sqrt{2}}\sin\theta$. For (b) substitute $u = \sin x$, which reduces it to (a).

## Solution

(a) Let $x = \frac{3}{\sqrt{2}}\sin\theta$. Then $dx = \frac{3}{\sqrt{2}}\cos\theta\,d\theta$ and $\sqrt{9-2x^2} = 3\cos\theta$, so

$$\int x^2\sqrt{9-2x^2}\,dx = \frac{81}{2\sqrt{2}}\int \sin^2\theta\cos^2\theta\,d\theta = \frac{81}{8\sqrt{2}}\int \sin^2 2\theta\,d\theta.$$

With $\sin^2 2\theta = \frac{1-\cos 4\theta}{2}$,

$$\frac{81}{8\sqrt{2}}\int \sin^2 2\theta\,d\theta = \frac{81}{16\sqrt{2}}\left(\theta - \frac{\sin 4\theta}{4}\right) + C.$$

$\sin\theta = \frac{\sqrt{2}x}{3}$, $\cos\theta = \frac{\sqrt{9-2x^2}}{3}$, $\theta = \arcsin\frac{\sqrt{2}x}{3}$, and

$$\frac{\sin 4\theta}{4} = \sin\theta\cos\theta\cos 2\theta = \frac{\sqrt{2}x}{3}\cdot\frac{\sqrt{9-2x^2}}{3}\cdot\frac{9-4x^2}{9} = \frac{\sqrt{2}\,x(9-4x^2)\sqrt{9-2x^2}}{81}.$$

Therefore

$$\text{(a)} = \boxed{\frac{81}{16\sqrt{2}}\arcsin\frac{\sqrt{2}x}{3} - \frac{x(9-4x^2)\sqrt{9-2x^2}}{16} + C}$$

(b) Let $u = \sin x$, so $du = \cos x\,dx$. Then (b) becomes $\int u^2\sqrt{9-2u^2}\,du$, which is (a) with $x$ replaced by $u$. Hence

$$\text{(b)} = \boxed{\frac{81}{16\sqrt{2}}\arcsin\frac{\sqrt{2}\sin x}{3} - \frac{\sin x\left(9-4\sin^2 x\right)\sqrt{9-2\sin^2 x}}{16} + C}$$
